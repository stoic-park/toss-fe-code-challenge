export const styles = {
  input: {
    base: {
      width: '100%',
      padding: '0.5rem',
      borderRadius: '0.25rem',
      backgroundColor: 'white',
    },
    normal: {
      border: '1px solid #e5e7eb',
    },
    error: {
      border: '1px solid #dc2626',
    }
  },
  errorMessage: {
    color: '#dc2626',
    fontSize: '0.875rem',
  },
  button: {
    base: {
      padding: '0.5rem 1rem',
      borderRadius: '0.25rem',
      cursor: 'pointer',
    },
    primary: {
      backgroundColor: '#2563eb',
      color: 'white',
      border: 'none',
    },
    secondary: {
      backgroundColor: 'white',
      color: '#374151',
      border: '1px solid #e5e7eb',
    }
  },
  label: {
    display: 'block',
    marginBottom: '0.5rem',
  },
  formGroup: {
    marginBottom: '1rem',
  }
} as const;
