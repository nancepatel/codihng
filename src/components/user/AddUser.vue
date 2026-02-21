<style scoped>
/* Modal Title Styling */
.modal-title {
    color: #2c3e50;
    font-weight: 600;
}

/* Form Label Styling */
label {
    display: block;
    width: 100%;
    margin-top: 10px;
    margin-bottom: 5px;
    text-align: left;
    color: #555;
    font-weight: 600;
    font-size: 0.95rem;
}

/* Form Input Styling */
input {
    display: block;
    width: 100%;
    margin-bottom: 15px;
    padding: 10px;
    box-sizing: border-box;
    border: 1px solid #ddd;
    border-radius: 5px;
    transition: border-color 0.3s ease;
}

input:focus {
    outline: none;
    border-color: #4caf50;
    box-shadow: 0 0 5px rgba(76, 175, 80, 0.2);
}

/* Modal Body Wrapper Styling */
.form-horizontal {
    width: 100%;
}

/* Error Message Styling */
.text-danger {
    color: #dc3545;
    font-size: 0.875rem;
    margin-top: 5px;
}

/* Button Group Styling */
.btn-group-wrapper {
    display: flex;
    gap: 10px;
    margin-top: 10px;
}
</style>
<template>
    <!-- User Modal Form -->
    <div class="modal fade" id="userModal" tabindex="-1" :aria-label="formTitle" aria-hidden="true" ref="modalRef">
        <div class="modal-dialog modal-lg">
            <div class="modal-content">
                <!-- Modal Header -->
                <div class="modal-header">
                    <h1 class="modal-title fs-5">{{ formTitle }}</h1>
                    <button type="button" class="btn-close" data-bs-dismiss="modal" aria-label="Close"
                        @click="closeModal" />
                </div>

                <!-- Modal Body -->
                <div class="modal-body">
                    <div class="form-horizontal">
                        <Form @submit="onSubmit" :validation-schema="validationSchema" enctype="multipart/form-data"
                            v-slot="{ resetForm }">
                            <!-- Register resetForm function -->
                            <span style="display:none">{{ registerReset(resetForm) }}</span>

                            <!-- Username Field -->
                            <div class="form-group p-2">
                                <label for="username">
                                    Username:
                                    <span class="text-danger">*</span>
                                </label>
                                <Field id="username" class="form-control m-2 p-2" name="username" type="text"
                                    v-model="formData.username" placeholder="Enter your username" />
                                <ErrorMessage name="username" class="text-danger" as="p" />
                            </div>

                            <!-- Email Field -->
                            <div class="form-group p-2">
                                <label for="email">
                                    Email:
                                    <span class="text-danger">*</span>
                                </label>
                                <Field id="email" class="form-control m-2 p-2" name="email" type="email"
                                    v-model="formData.email" placeholder="Enter your email" />
                                <ErrorMessage name="email" class="text-danger" as="p" />
                            </div>

                            <!-- Password Field (only for new users) -->
                            <div v-if="!isEditing" class="form-group p-2">
                                <label for="password">
                                    Password:
                                    <span class="text-danger">*</span>
                                </label>
                                <Field id="password" class="form-control m-2 p-2" name="password" type="password"
                                    autocomplete="new-password" placeholder="Enter your password" />
                                <ErrorMessage name="password" class="text-danger" as="p" />
                            </div>

                            <!-- Confirm Password Field (only for new users) -->
                            <div v-if="!isEditing" class="form-group p-2">
                                <label for="confirmPassword">
                                    Confirm Password:
                                    <span class="text-danger">*</span>
                                </label>
                                <Field id="confirmPassword" class="form-control m-2 p-2" name="confirmPassword"
                                    type="password" autocomplete="new-password" placeholder="Confirm your password" />
                                <ErrorMessage name="confirmPassword" class="text-danger" as="p" />
                            </div>

                            <!-- Phone Number Field -->
                            <div class="form-group p-2">
                                <label for="phone">
                                    Mobile Number:
                                    <span class="text-danger">*</span>
                                </label>
                                <Field id="phone" class="form-control m-2 p-2" name="phone" type="text"
                                    v-model="formData.phone" placeholder="Enter your mobile number" maxlength="10" />
                                <ErrorMessage name="phone" class="text-danger" as="p" />
                            </div>

                            <!-- Image Upload Field -->
                            <div class="form-group p-2">
                                <label for="image">Image:</label>
                                <Field id="image" class="form-control m-2 p-2" name="image" type="file" />
                                <ErrorMessage name="image" class="text-danger" as="p" />
                            </div>

                            <!-- Image Preview -->
                            <div v-if="formData.image" class="col-2 mb-3">
                                <img :src="getImageUrl(formData.image)" alt="User profile preview" width="80"
                                    height="80" class="rounded" />
                            </div>

                            <!-- Form Action Buttons -->
                            <div class="form-group p-2 row">
                                <div class="col-6 btn-group-wrapper">
                                    <button type="submit" class="btn btn-primary m-2" :disabled="isSubmitting">
                                        {{ isSubmitting ? 'Submitting...' : 'Submit' }}
                                    </button>
                                    <button type="button" @click="resetFormFields" class="btn btn-secondary m-2">
                                        Reset
                                    </button>
                                </div>
                            </div>
                        </Form>
                    </div>
                </div>
            </div>
        </div>
    </div>
</template>

<script setup>

import { ref, onMounted, computed, defineExpose } from 'vue';
import { useToast } from 'vue-toastification';
import { useStore } from 'vuex';
import { Form, Field, ErrorMessage } from 'vee-validate';
import * as yup from 'yup';
import { Modal } from 'bootstrap';

// Constants

const SUPPORTED_IMAGE_FORMATS = ['image/jpg', 'image/jpeg', 'image/gif', 'image/png'];
const PHONE_NUMBER_LENGTH = 10;
const PASSWORD_MIN_LENGTH = 6;
const STORAGE_URL = process.env.VUE_APP_STORAGE || '/storage/';

// Reactive State

const formData = ref({
    username: '',
    email: '',
    phone: '',
    image: null,
});

const modalRef = ref(null);
const resetFormRef = ref(null);
const currentEditingUserId = ref(null);
const isSubmitting = ref(false);

let modalInstance = null;

const store = useStore();
const toast = useToast();

// Computed Properties
// Determines if the form is in edit mode based on presence of user ID

const isEditing = computed(() => !!currentEditingUserId.value);

//Dynamic form title based on edit mode

const formTitle = computed(() => {
    if (isEditing.value) {
        return `Edit User: ${formData.value.username}`;
    }
    return 'Add New User';
});

// Validation schema that varies based on form mode
const validationSchema = computed(() => {
    const baseSchema = {
        username: yup
            .string()
            .required('Username is required')
            .min(3, 'Username must be at least 3 characters'),
        phone: yup
            .string()
            .required('Phone is required')
            .length(PHONE_NUMBER_LENGTH, `Phone number must be exactly ${PHONE_NUMBER_LENGTH} digits`)
            .matches(/^\d+$/, 'Phone number must contain only digits'),
        email: yup
            .string()
            .email('Invalid email format')
            .required('Email is required'),
        image: yup
            .mixed()
            .test('fileFormat', 'Unsupported file format. Allowed: JPG, JPEG, GIF, PNG', (value) =>
                !value || SUPPORTED_IMAGE_FORMATS.includes(value.type)
            ),
    };

    // Include password validation only for new users
    if (!isEditing.value) {
        return yup.object({
            ...baseSchema,
            password: yup
                .string()
                .min(PASSWORD_MIN_LENGTH, `Password must be at least ${PASSWORD_MIN_LENGTH} characters`)
                .required('Password is required'),
            confirmPassword: yup
                .string()
                .oneOf([yup.ref('password'), null], 'Passwords must match')
                .required('Confirm Password is required'),
        });
    }

    return yup.object(baseSchema);
});

// Lifecycle Hooks

// Initialize Bootstrap Modal on component mount
onMounted(() => {
    if (modalRef.value) {
        modalInstance = new Modal(modalRef.value);
    }
});

// Methods

// Register the Form's resetForm function for later use
function registerReset(resetFn) {
    resetFormRef.value = resetFn;
    return '';
}

// Get the storage URL for image preview
function getImageUrl(imagePath) {
    if (!imagePath) return '';
    const prefix = imagePath.startsWith('http') ? '' : STORAGE_URL;
    return prefix + imagePath;
}

// Reset form fields to initial state
function resetFormFields() {
    formData.value = {
        username: '',
        email: '',
        phone: '',
        image: null,
    };

    // Call vee-validate's resetForm if registered
    if (resetFormRef.value) {
        try {
            resetFormRef.value();
        } catch (error) {
            console.error('[AddUser] Error resetting form validation:', error);
        }
    }
}

// Close the modal and reset the form
function closeModal() {
    // Hide Bootstrap modal
    if (modalInstance) {
        modalInstance.hide();
    }

    // Reset form and state
    resetFormFields();
    currentEditingUserId.value = null;
}

// Handle form submission for adding or updating user
const onSubmit = async (values) => {
    try {
        isSubmitting.value = true;

        // Build FormData payload
        const payload = new FormData();
        payload.append('name', values.username);
        payload.append('email', values.email);
        payload.append('phone', values.phone);

        // Include password only for new users
        if (!isEditing.value) {
            payload.append('password', values.password);
        } else {
            payload.append('id', currentEditingUserId.value);
        }

        // Include image file if provided
        if (values.image && values.image[0]) {
            payload.append('image', values.image[0]);
        }

        // Dispatch appropriate Vuex action
        const action = isEditing.value
            ? store.dispatch('updateUser', payload)
            : store.dispatch('addUser', payload);

        await action;

        // Show success and close modal
        const message = isEditing.value
            ? 'User updated successfully!'
            : 'User added successfully!';
        toast.success(message);

        closeModal();
    } catch (error) {
        console.error('[AddUser] Error submitting form:', error);
        const errorMessage = error.response?.data?.message || 'Please try again.';
        toast.error(`Failed to submit form. ${errorMessage}`);
    } finally {
        isSubmitting.value = false;
    }
};

/**
 * Show modal and populate form with user data (for editing) or clear form (for adding)
 */
function showModal(userData = null) {
    if (!modalInstance) return;

    modalInstance.show();

    if (userData && userData.id) {
        // Edit mode: populate form with user data
        currentEditingUserId.value = userData.id;
        formData.value = {
            username: userData.name || '',
            email: userData.email || '',
            phone: userData.phone || '',
            image: userData.image || null,
        };
    } else {
        // Add mode: clear form
        currentEditingUserId.value = null;
        resetFormFields();
    }
}

// Expose Public Methods
defineExpose({
    showModal,
});

</script>
