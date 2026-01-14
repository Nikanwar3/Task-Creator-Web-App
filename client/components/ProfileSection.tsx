'use client';

import { useState, useEffect } from 'react';
import { profileAPI } from '@/lib/api';

interface Profile {
  id: string;
  name: string;
  email: string;
  profile: {
    bio: string;
    avatar: string;
  };
  createdAt: string;
}

export default function ProfileSection() {
  const [profile, setProfile] = useState<Profile | null>(null);
  const [loading, setLoading] = useState(true);
  const [editing, setEditing] = useState(false);
  const [formData, setFormData] = useState({ name: '', bio: '', avatar: '' });
  const [errors, setErrors] = useState<{ name?: string; bio?: string; avatar?: string; general?: string }>({});
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    loadProfile();
  }, []);

  const loadProfile = async () => {
    try {
      setLoading(true);
      const response = await profileAPI.getProfile();
      if (response.success) {
        setProfile(response.profile);
        setFormData({
          name: response.profile.name,
          bio: response.profile.profile?.bio || '',
          avatar: response.profile.profile?.avatar || '',
        });
      }
    } catch (error: any) {
      setErrors({ general: 'Failed to load profile' });
    } finally {
      setLoading(false);
    }
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
    setErrors({});
  };

  const validate = () => {
    const newErrors: { name?: string; bio?: string; avatar?: string } = {};
    
    if (formData.name && formData.name.length > 50) {
      newErrors.name = 'Name cannot exceed 50 characters';
    }
    
    if (formData.bio && formData.bio.length > 500) {
      newErrors.bio = 'Bio cannot exceed 500 characters';
    }
    
    if (formData.avatar && !/^https?:\/\/.+/.test(formData.avatar)) {
      newErrors.avatar = 'Avatar must be a valid URL';
    }
    
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!validate()) return;
    
    setSaving(true);
    setErrors({});
    
    try {
      const response = await profileAPI.updateProfile({
        name: formData.name || undefined,
        bio: formData.bio || undefined,
        avatar: formData.avatar || undefined,
      });
      
      if (response.success) {
        setProfile(response.profile);
        setEditing(false);
      }
    } catch (error: any) {
      setErrors({ general: 'Failed to update profile' });
    } finally {
      setSaving(false);
    }
  };

  if (loading) {
    return (
      <div className="flex justify-center items-center py-12">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary-600"></div>
      </div>
    );
  }

  if (!profile) {
    return (
      <div className="card">
        <p className="text-red-600">Failed to load profile</p>
      </div>
    );
  }

  return (
    <div className="card max-w-2xl">
      <div className="flex justify-between items-center mb-6">
        <h2 className="text-3xl font-bold bg-gradient-to-r from-primary-600 to-purple-600 bg-clip-text text-transparent">Profile</h2>
        {!editing && (
          <button
            onClick={() => setEditing(true)}
            className="btn-primary"
          >
            Edit Profile
          </button>
        )}
      </div>

      {errors.general && (
        <div className="bg-red-50 border border-red-200 text-red-700 px-4 py-3 rounded mb-4">
          {errors.general}
        </div>
      )}

      {editing ? (
        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label htmlFor="name" className="block text-sm font-medium text-gray-700 mb-1">
              Name
            </label>
            <input
              id="name"
              name="name"
              type="text"
              className={`input-field text-gray-900 ${errors.name ? 'border-red-500 ring-red-500' : ''}`}
              value={formData.name}
              onChange={handleChange}
            />
            {errors.name && (
              <p className="mt-1 text-sm text-red-600">{errors.name}</p>
            )}
          </div>

          <div>
            <label htmlFor="email" className="block text-sm font-medium text-gray-700 mb-1">
              Email
            </label>
            <input
              id="email"
              type="email"
              className="input-field bg-gray-100 text-gray-600 cursor-not-allowed"
              value={profile.email}
              disabled
            />
            <p className="mt-1 text-xs text-gray-500">Email cannot be changed</p>
          </div>

          <div>
            <label htmlFor="bio" className="block text-sm font-medium text-gray-700 mb-1">
              Bio
            </label>
            <textarea
              id="bio"
              name="bio"
              rows={4}
              className={`input-field text-gray-900 ${errors.bio ? 'border-red-500 ring-red-500' : ''}`}
              value={formData.bio}
              onChange={handleChange}
              placeholder="Tell us about yourself..."
            />
            {errors.bio && (
              <p className="mt-1 text-sm text-red-600">{errors.bio}</p>
            )}
            <p className="mt-1 text-xs text-gray-500">{formData.bio.length}/500 characters</p>
          </div>

          <div>
            <label htmlFor="avatar" className="block text-sm font-medium text-gray-700 mb-1">
              Avatar URL
            </label>
            <input
              id="avatar"
              name="avatar"
              type="url"
              className={`input-field text-gray-900 ${errors.avatar ? 'border-red-500 ring-red-500' : ''}`}
              value={formData.avatar}
              onChange={handleChange}
              placeholder="https://example.com/avatar.jpg"
            />
            {errors.avatar && (
              <p className="mt-1 text-sm text-red-600">{errors.avatar}</p>
            )}
          </div>

          <div className="flex space-x-4">
            <button
              type="submit"
              disabled={saving}
              className="btn-primary"
            >
              {saving ? 'Saving...' : 'Save Changes'}
            </button>
            <button
              type="button"
              onClick={() => {
                setEditing(false);
                setFormData({
                  name: profile.name,
                  bio: profile.profile?.bio || '',
                  avatar: profile.profile?.avatar || '',
                });
                setErrors({});
              }}
              className="btn-secondary"
            >
              Cancel
            </button>
          </div>
        </form>
      ) : (
        <div className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-gray-700">Name</label>
            <p className="mt-1 text-gray-900">{profile.name}</p>
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700">Email</label>
            <p className="mt-1 text-gray-900">{profile.email}</p>
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700">Bio</label>
            <p className="mt-1 text-gray-900">{profile.profile?.bio || 'No bio set'}</p>
          </div>
          {profile.profile?.avatar && (
            <div>
              <label className="block text-sm font-medium text-gray-700">Avatar</label>
              <img
                src={profile.profile.avatar}
                alt="Avatar"
                className="mt-2 w-24 h-24 rounded-full object-cover"
              />
            </div>
          )}
          <div>
            <label className="block text-sm font-medium text-gray-700">Member since</label>
            <p className="mt-1 text-gray-900">
              {new Date(profile.createdAt).toLocaleDateString()}
            </p>
          </div>
        </div>
      )}
    </div>
  );
}

