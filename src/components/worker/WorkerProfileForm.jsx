import React, { useState } from 'react';
import { FaCamera, FaPlus, FaTrash } from 'react-icons/fa';
import api from '../api';
import toast from 'react-hot-toast';

const WorkerProfileForm = ({ onSubmit }) => {
  const [formData, setFormData] = useState({
    category: '',
    subCategory: '',
    skills: [],
    experience: '',
    description: '',
    hourlyRate: '',
    location: '',
    serviceArea: [],
    availability: [],
    portfolio: [],
    certifications: [],
    languages: [],
    emergencyService: false,
    insurance: false
  });

  const categories = [
    { name: 'Plumbing', icon: '🔧', subCategories: ['Pipe Repair', 'Installation', 'Drain Cleaning'] },
    { name: 'Electrical', icon: '⚡', subCategories: ['Wiring', 'Repair', 'Installation'] },
    { name: 'Carpentry', icon: '🔨', subCategories: ['Furniture', 'Repair', 'Installation'] },
    { name: 'Cleaning', icon: '🧹', subCategories: ['Home', 'Office', 'Deep Clean'] },
    { name: 'Babysitting', icon: '👶', subCategories: ['Full-time', 'Part-time', 'Emergency'] },
    { name: 'Mechanic', icon: '🔧', subCategories: ['Car', 'Motorcycle', 'Truck'] }
  ];

  const handleCategoryChange = (e) => {
    const selected = categories.find(c => c.name === e.target.value);
    setFormData({ ...formData, category: e.target.value, subCategory: '' });
  };

  const addSkill = (skill) => {
    if (skill && !formData.skills.includes(skill)) {
      setFormData({ ...formData, skills: [...formData.skills, skill] });
    }
  };

  const removeSkill = (skill) => {
    setFormData({ ...formData, skills: formData.skills.filter(s => s !== skill) });
  };

  const handlePortfolioUpload = (e) => {
    const files = Array.from(e.target.files);
    setFormData({ ...formData, portfolio: [...formData.portfolio, ...files] });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const formDataToSend = new FormData();
      Object.keys(formData).forEach(key => {
        if (key === 'portfolio') {
          formData.portfolio.forEach(file => {
            formDataToSend.append('portfolio', file);
          });
        } else if (key === 'skills' || key === 'availability') {
          formDataToSend.append(key, JSON.stringify(formData[key]));
        } else {
          formDataToSend.append(key, formData[key]);
        }
      });

      const response = await api.post('/worker/profile', formDataToSend, {
        headers: { 'Content-Type': 'multipart/form-data' }
      });

      toast.success('Profile created successfully!');
      onSubmit?.(response.data);
    } catch (error) {
      toast.error('Failed to create profile');
    }
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-6 bg-white rounded-xl shadow-lg p-6">
      <h2 className="text-2xl font-bold text-gray-900 mb-6">Complete Your Worker Profile</h2>

      {/* Category Selection */}
      <div className="grid md:grid-cols-2 gap-4">
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Service Category
          </label>
          <select
            value={formData.category}
            onChange={handleCategoryChange}
            className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500"
            required
          >
            <option value="">Select Category</option>
            {categories.map(cat => (
              <option key={cat.name} value={cat.name}>{cat.icon} {cat.name}</option>
            ))}
          </select>
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Sub-Category
          </label>
          <select
            value={formData.subCategory}
            onChange={(e) => setFormData({...formData, subCategory: e.target.value})}
            className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500"
            disabled={!formData.category}
          >
            <option value="">Select Sub-Category</option>
            {formData.category && categories
              .find(c => c.name === formData.category)
              ?.subCategories.map(sub => (
                <option key={sub} value={sub}>{sub}</option>
              ))}
          </select>
        </div>
      </div>

      {/* Skills */}
      <div>
        <label className="block text-sm font-medium text-gray-700 mb-2">
          Skills
        </label>
        <div className="flex flex-wrap gap-2 mb-2">
          {formData.skills.map(skill => (
            <span key={skill} className="px-3 py-1 bg-primary-100 text-primary-700 rounded-full text-sm flex items-center">
              {skill}
              <button type="button" onClick={() => removeSkill(skill)} className="ml-2 text-red-500">
                <FaTrash size={10} />
              </button>
            </span>
          ))}
        </div>
        <div className="flex gap-2">
          <input
            type="text"
            placeholder="Add a skill"
            className="flex-1 px-4 py-2 border border-gray-300 rounded-lg"
            onKeyPress={(e) => {
              if (e.key === 'Enter') {
                e.preventDefault();
                addSkill(e.target.value);
                e.target.value = '';
              }
            }}
          />
        </div>
      </div>

      {/* Experience & Rate */}
      <div className="grid md:grid-cols-2 gap-4">
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Years of Experience
          </label>
          <input
            type="number"
            value={formData.experience}
            onChange={(e) => setFormData({...formData, experience: e.target.value})}
            className="w-full px-4 py-2 border border-gray-300 rounded-lg"
            min="0"
            required
          />
        </div>
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Hourly Rate (RWF)
          </label>
          <input
            type="number"
            value={formData.hourlyRate}
            onChange={(e) => setFormData({...formData, hourlyRate: e.target.value})}
            className="w-full px-4 py-2 border border-gray-300 rounded-lg"
            min="0"
            required
          />
        </div>
      </div>

      {/* Description */}
      <div>
        <label className="block text-sm font-medium text-gray-700 mb-2">
          Professional Bio
        </label>
        <textarea
          value={formData.description}
          onChange={(e) => setFormData({...formData, description: e.target.value})}
          rows="4"
          className="w-full px-4 py-2 border border-gray-300 rounded-lg"
          placeholder="Describe your experience, skills, and what makes you unique..."
          required
        />
      </div>

      {/* Service Area */}
      <div>
        <label className="block text-sm font-medium text-gray-700 mb-2">
          Service Area (Districts you serve)
        </label>
        <select
          multiple
          value={formData.serviceArea}
          onChange={(e) => setFormData({
            ...formData, 
            serviceArea: Array.from(e.target.selectedOptions, option => option.value)
          })}
          className="w-full px-4 py-2 border border-gray-300 rounded-lg"
          size="4"
        >
          <option value="kigali">Kigali</option>
          <option value="musanze">Musanze</option>
          <option value="rubavu">Rubavu</option>
          <option value="huye">Huye</option>
          <option value="nyagatare">Nyagatare</option>
          <option value="ruhango">Ruhango</option>
        </select>
        <p className="text-sm text-gray-500 mt-1">Hold Ctrl/Cmd to select multiple</p>
      </div>

      {/* Portfolio Upload */}
      <div>
        <label className="block text-sm font-medium text-gray-700 mb-2">
          Portfolio / Work Samples
        </label>
        <div className="border-2 border-dashed border-gray-300 rounded-lg p-6 text-center">
          <input
            type="file"
            multiple
            accept="image/*"
            onChange={handlePortfolioUpload}
            className="hidden"
            id="portfolio-upload"
          />
          <label htmlFor="portfolio-upload" className="cursor-pointer">
            <FaCamera className="mx-auto text-3xl text-gray-400 mb-2" />
            <p className="text-gray-600">Click to upload images of your work</p>
            <p className="text-sm text-gray-500">PNG, JPG up to 5MB each</p>
          </label>
        </div>
        {formData.portfolio.length > 0 && (
          <div className="grid grid-cols-4 gap-2 mt-2">
            {formData.portfolio.map((file, index) => (
              <div key={index} className="relative">
                <img
                  src={URL.createObjectURL(file)}
                  alt={`Portfolio ${index}`}
                  className="w-full h-20 object-cover rounded-lg"
                />
                <button
                  type="button"
                  onClick={() => setFormData({
                    ...formData,
                    portfolio: formData.portfolio.filter((_, i) => i !== index)
                  })}
                  className="absolute -top-2 -right-2 bg-red-500 text-white rounded-full p-1 text-xs"
                >
                  ×
                </button>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Certifications */}
      <div>
        <label className="block text-sm font-medium text-gray-700 mb-2">
          Certifications
        </label>
        <input
          type="text"
          placeholder="e.g., Certified Electrician, First Aid, etc."
          className="w-full px-4 py-2 border border-gray-300 rounded-lg"
          value={formData.certifications.join(', ')}
          onChange={(e) => setFormData({
            ...formData,
            certifications: e.target.value.split(',').map(s => s.trim())
          })}
        />
      </div>

      {/* Languages */}
      <div>
        <label className="block text-sm font-medium text-gray-700 mb-2">
          Languages Spoken
        </label>
        <div className="flex gap-2 flex-wrap">
          {['English', 'Kinyarwanda', 'French', 'Swahili'].map(lang => (
            <label key={lang} className="flex items-center gap-2">
              <input
                type="checkbox"
                value={lang}
                checked={formData.languages.includes(lang)}
                onChange={(e) => {
                  if (e.target.checked) {
                    setFormData({...formData, languages: [...formData.languages, lang]});
                  } else {
                    setFormData({...formData, languages: formData.languages.filter(l => l !== lang)});
                  }
                }}
                className="rounded text-primary-600"
              />
              <span className="text-sm">{lang}</span>
            </label>
          ))}
        </div>
      </div>

      {/* Additional Services */}
      <div className="flex gap-6">
        <label className="flex items-center gap-2">
          <input
            type="checkbox"
            checked={formData.emergencyService}
            onChange={(e) => setFormData({...formData, emergencyService: e.target.checked})}
            className="rounded text-primary-600"
          />
          <span className="text-sm">24/7 Emergency Service</span>
        </label>
        <label className="flex items-center gap-2">
          <input
            type="checkbox"
            checked={formData.insurance}
            onChange={(e) => setFormData({...formData, insurance: e.target.checked})}
            className="rounded text-primary-600"
          />
          <span className="text-sm">Insured Professional</span>
        </label>
      </div>

      <button type="submit" className="w-full btn-primary py-3">
        Create Professional Profile
      </button>
    </form>
  );
};

export default WorkerProfileForm;