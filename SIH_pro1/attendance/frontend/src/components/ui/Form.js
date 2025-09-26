import React from 'react';

const Form = ({ children, onSubmit, className = '', ...props }) => {
  return (
    <form 
      onSubmit={onSubmit} 
      className={`space-y-6 ${className}`} 
      {...props}
    >
      {children}
    </form>
  );
};

export const FormField = ({ 
  label, 
  error, 
  children, 
  className = '',
  ...props 
}) => {
  return (
    <div className={className} {...props}>
      {label && (
        <label className="block text-sm font-medium text-gray-700 mb-1">
          {label}
        </label>
      )}
      {children}
      {error && (
        <p className="mt-1 text-sm text-red-600">{error}</p>
      )}
    </div>
  );
};

export const Input = ({ 
  type = 'text', 
  className = '', 
  ...props 
}) => {
  return (
    <input
      type={type}
      className={`block w-full shadow-sm sm:text-sm border-gray-300 rounded-md focus:ring-indigo-500 focus:border-indigo-500 ${className}`}
      {...props}
    />
  );
};

export const Select = ({ 
  children, 
  className = '', 
  ...props 
}) => {
  return (
    <select
      className={`block w-full pl-3 pr-10 py-2 text-base border-gray-300 focus:outline-none focus:ring-indigo-500 focus:border-indigo-500 sm:text-sm rounded-md ${className}`}
      {...props}
    >
      {children}
    </select>
  );
};

export const Textarea = ({ 
  className = '', 
  ...props 
}) => {
  return (
    <textarea
      rows={4}
      className={`shadow-sm block w-full focus:ring-indigo-500 focus:border-indigo-500 sm:text-sm border border-gray-300 rounded-md ${className}`}
      {...props}
    />
  );
};

export const Checkbox = ({ 
  label, 
  className = '', 
  ...props 
}) => {
  return (
    <div className={`flex items-center ${className}`}>
      <input
        type="checkbox"
        className="h-4 w-4 text-indigo-600 focus:ring-indigo-500 border-gray-300 rounded"
        {...props}
      />
      {label && (
        <label className="ml-2 block text-sm text-gray-900">
          {label}
        </label>
      )}
    </div>
  );
};

Form.Field = FormField;
Form.Input = Input;
Form.Select = Select;
Form.Textarea = Textarea;
Form.Checkbox = Checkbox;

export default Form;