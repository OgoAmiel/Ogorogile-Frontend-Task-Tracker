import axios from 'axios'

export default {
  name: 'RegisterPage',
  emits: ['show-login'],

  data() {
    return {
      form: {
        username: '',
        first_name: '',
        last_name: '',
        email: '',
        password: '',
        confirm_password: '',
      },
      fieldErrors: {
        username: '',
        email: '',
        password: '',
        confirm_password: '',
      },
      loading: false,
      errorMsg: '',
      successMessage: '',
    }
  },

  methods: {
    clearError(field) {
      this.fieldErrors[field] = ''
      this.errorMsg = ''
      this.successMessage = ''
    },

    validate() {
      let valid = true

      this.fieldErrors = {
        username: '',
        email: '',
        password: '',
        confirm_password: '',
      }
      this.errorMsg = ''
      this.successMessage = ''

      if (!this.form.username) {
        this.fieldErrors.username = 'Username is required.'
        valid = false
      }

      if (!this.form.email) {
        this.fieldErrors.email = 'Email is required.'
        valid = false
      } else if (!/^\S+@\S+\.\S+$/.test(this.form.email)) {
        this.fieldErrors.email = 'Email must be valid.'
        valid = false
      }

      if (!this.form.password) {
        this.fieldErrors.password = 'Password is required.'
        valid = false
      } else if (this.form.password.length < 8) {
        this.fieldErrors.password = 'Password must be at least 8 characters long.'
        valid = false
      }

      if (!this.form.confirm_password) {
        this.fieldErrors.confirm_password = 'Please confirm your password.'
        valid = false
      } else if (this.form.password !== this.form.confirm_password) {
        this.fieldErrors.confirm_password = 'Passwords do not match.'
        valid = false
      }

      return valid
    },

    async handleRegister() {
      if (this.loading) return
      if (!this.validate()) return

      this.loading = true

      try {
        const response = await axios.post(`${import.meta.env.VITE_BACKEND_API_URL}/user_management/register_user/`, {
          username: this.form.username,
          first_name: this.form.first_name,
          last_name: this.form.last_name,
          email: this.form.email,
          password: this.form.password,
        })

        this.successMessage = response.data?.message || 'Registration successful. You can now sign in.'
        this.errorMsg = ''
        this.form = {
          username: '',
          first_name: '',
          last_name: '',
          email: '',
          password: '',
          confirm_password: '',
        }
      } catch (error) {
        const responseData = error?.response?.data || {}
        if (responseData.message) {
          this.errorMsg = responseData.message
        } else if (responseData.username || responseData.email || responseData.password) {
          this.errorMsg = 'Please fix the highlighted fields.'
          this.fieldErrors.username = responseData.username?.join(' ') || ''
          this.fieldErrors.email = responseData.email?.join(' ') || ''
          this.fieldErrors.password = responseData.password?.join(' ') || ''
        } else {
          this.errorMsg = error?.response?.data?.detail || 'Unable to create account. Please try again.'
        }
      } finally {
        this.loading = false
      }
    },

    emitShowLogin() {
      this.$emit('show-login')
    },
  },
}
