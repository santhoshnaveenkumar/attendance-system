import React, { useState, useEffect } from 'react';
import { useAuth } from '../context/AuthContext';
import api from '../services/api';
import Button from '../components/ui/Button';
import Form, { FormField, Input } from '../components/ui/Form';

const Profile = () => {
  const { user, updateUser } = useAuth();
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    department: ''
  });
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);

  useEffect(() => {
    if (user) {
      setFormData({
        name: user.name,
        email: user.email,
        department: user.department || ''
      });
    }
  }, [user]);

  const { name, email, department } = formData;

  const onChange = e => setFormData({ ...formData, [e.target.name]: e.target.value });

  const onSubmit = async e => {
    e.preventDefault();
    setLoading(true);
    try {
      const res = await api.put('/users/profile', formData);
      updateUser(res.data);
      setSuccess(true);
      setTimeout(() => setSuccess(false), 3000);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="bg-white shadow rounded-lg p-6">
          <h1 className="text-2xl font-bold text-gray-900 mb-6">Your Profile</h1>
          
          {success && (
            <div className="mb-4 p-4 bg-green-50 text-green-700 rounded-md">
              Profile updated successfully!
            </div>
          )}
          
          <Form onSubmit={onSubmit}>
            <FormField label="Full Name">
              <Input
                type="text"
                name="name"
                value={name}
                onChange={onChange}
                required
              />
            </FormField>
            
            <FormField label="Email Address">
              <Input
                type="email"
                name="email"
                value={email}
                onChange={onChange}
                required
              />
            </FormField>
            
            <FormField label="Department">
              <Input
                type="text"
                name="department"
                value={department}
                onChange={onChange}
              />
            </FormField>
            
            <div className="mt-6">
              <Button
                type="submit"
                disabled={loading}
                className="w-full"
              >
                {loading ? 'Updating...' : 'Update Profile'}
              </Button>
            </div>
          </Form>
          
          <div className="mt-8 pt-6 border-t border-gray-200">
            <h2 className="text-lg font-medium text-gray-900 mb-4">Face Registration</h2>
            <p className="text-gray-600 mb-4">
              Register your face for automatic attendance marking.
            </p>
            <Button variant="outline">
              Register Face
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Profile;