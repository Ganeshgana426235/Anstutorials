import { useState, FormEvent } from 'react';
import { ArrowLeft, CheckCircle } from 'lucide-react';

interface TutorFormProps {
  onBack: () => void;
}

export default function TutorForm({ onBack }: TutorFormProps) {
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);
  const [formData, setFormData] = useState({
    fullName: '',
    mobileNumber: '',
    email: '',
    city: '',
    area: '',
    pincode: '',
    qualification: '',
    specialization: '',
    experience: '',
    classesCanTeach: [] as string[],
    subjectsCanTeach: [] as string[],
    teachingModes: [] as string[],
    availableDays: '',
    timeSlots: [] as string[],
    expectedFees: '',
    travelDistance: '',
    languages: [] as string[],
    about: '',
  });

  const classOptions = ['1-5', '6-8', '9-10', 'Intermediate', 'Degree', 'Competitive Exams'];
  const subjectOptions = ['Maths', 'Science', 'Physics', 'Chemistry', 'Biology', 'English', 'Telugu', 'Hindi', 'Competitive Exams'];
  const modeOptions = ['Home Tuition', 'Online Tuition', 'Institute / Center'];
  const timeSlotOptions = ['Morning', 'Afternoon', 'Evening'];
  const languageOptions = ['English', 'Telugu', 'Hindi'];

  const toggleArrayItem = (array: string[], item: string) => {
    return array.includes(item) ? array.filter((i) => i !== item) : [...array, item];
  };

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);

    // Prepare data for Web3Forms
    // We convert arrays to strings so they display correctly in the email
    const submissionData = {
      ...formData,
      access_key: "2ba0f92c-6d76-42bf-a1f3-ca935e1623a8", // REPLACE WITH YOUR KEY
      subject: `New Tutor Registration: ${formData.fullName}`,
      from_name: "Tutor Portal",
      classesCanTeach: formData.classesCanTeach.join(', '),
      subjectsCanTeach: formData.subjectsCanTeach.join(', '),
      teachingModes: formData.teachingModes.join(', '),
      timeSlots: formData.timeSlots.join(', '),
      languages: formData.languages.join(', '),
    };

    try {
      const response = await fetch("https://api.web3forms.com/submit", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Accept: "application/json"
        },
        body: JSON.stringify(submissionData)
      });

      const result = await response.json();

      if (result.success) {
        setIsSuccess(true);
      } else {
        throw new Error(result.message || "Submission failed");
      }
    } catch (error) {
      console.error('Error submitting form:', error);
      alert('Failed to submit form. Please try again.');
    } finally {
      setIsSubmitting(false);
    }
  };

  if (isSuccess) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-emerald-50 via-teal-50 to-cyan-50 flex items-center justify-center p-4">
        <div className="bg-white rounded-2xl p-8 shadow-xl text-center max-w-md">
          <div className="w-20 h-20 mx-auto mb-6 bg-gradient-to-br from-green-400 to-emerald-500 rounded-full flex items-center justify-center">
            <CheckCircle className="w-12 h-12 text-white" />
          </div>
          <h2 className="text-3xl font-bold text-gray-800 mb-4">Registration Successful!</h2>
          <p className="text-gray-600 mb-6">
            Thank you for registering. Your profile has been submitted successfully via Web3Forms.
          </p>
          <button
            onClick={onBack}
            className="bg-gradient-to-r from-emerald-500 to-teal-500 text-white px-8 py-3 rounded-lg font-semibold hover:shadow-lg transition-shadow"
          >
            Back to Home
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-emerald-50 via-teal-50 to-cyan-50 p-4 py-8">
      <div className="max-w-3xl mx-auto">
        <button
          onClick={onBack}
          className="mb-6 flex items-center gap-2 text-gray-600 hover:text-gray-800 transition-colors"
        >
          <ArrowLeft className="w-5 h-5" />
          Back
        </button>

        <div className="bg-white rounded-2xl shadow-xl p-8">
          <div className="mb-8">
            <h1 className="text-4xl font-bold bg-gradient-to-r from-emerald-600 to-teal-600 bg-clip-text text-transparent mb-2">
              Tutor Registration
            </h1>
            <p className="text-gray-600">Join our platform and connect with eager students</p>
          </div>

          <form onSubmit={handleSubmit} className="space-y-8">
            {/* 1. Personal Details */}
            <div>
              <h2 className="text-2xl font-bold text-gray-800 mb-4 pb-2 border-b-2 border-emerald-200">
                1. Personal Details
              </h2>
              <div className="space-y-4">
                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-2">Full Name *</label>
                  <input
                    name="fullName"
                    type="text"
                    required
                    value={formData.fullName}
                    onChange={(e) => setFormData({ ...formData, fullName: e.target.value })}
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-emerald-500"
                  />
                </div>
                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-2">Mobile Number *</label>
                  <input
                    name="mobileNumber"
                    type="tel"
                    required
                    value={formData.mobileNumber}
                    onChange={(e) => setFormData({ ...formData, mobileNumber: e.target.value })}
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-emerald-500"
                  />
                </div>
                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-2">Email ID</label>
                  <input
                    name="email"
                    type="email"
                    value={formData.email}
                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-emerald-500"
                  />
                </div>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                  <input
                    name="city"
                    placeholder="City *"
                    type="text"
                    required
                    value={formData.city}
                    onChange={(e) => setFormData({ ...formData, city: e.target.value })}
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-emerald-500"
                  />
                  <input
                    name="area"
                    placeholder="Area"
                    type="text"
                    value={formData.area}
                    onChange={(e) => setFormData({ ...formData, area: e.target.value })}
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-emerald-500"
                  />
                  <input
                    name="pincode"
                    placeholder="Pincode"
                    type="text"
                    value={formData.pincode}
                    onChange={(e) => setFormData({ ...formData, pincode: e.target.value })}
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-emerald-500"
                  />
                </div>
              </div>
            </div>

            {/* 2. Qualification Details */}
            <div>
              <h2 className="text-2xl font-bold text-gray-800 mb-4 pb-2 border-b-2 border-teal-200">
                2. Qualification Details
              </h2>
              <div className="space-y-4">
                <input
                  name="qualification"
                  placeholder="Highest Qualification *"
                  type="text"
                  required
                  value={formData.qualification}
                  onChange={(e) => setFormData({ ...formData, qualification: e.target.value })}
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-emerald-500"
                />
                <input
                  name="specialization"
                  placeholder="Specialization / Major Subject"
                  type="text"
                  value={formData.specialization}
                  onChange={(e) => setFormData({ ...formData, specialization: e.target.value })}
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-emerald-500"
                />
                <select
                  name="experience"
                  required
                  value={formData.experience}
                  onChange={(e) => setFormData({ ...formData, experience: e.target.value })}
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-emerald-500"
                >
                  <option value="">Select Teaching Experience *</option>
                  <option value="Fresher">Fresher</option>
                  <option value="1-3 years">1-3 years</option>
                  <option value="3-5 years">3-5 years</option>
                  <option value="5+ years">5+ years</option>
                </select>
              </div>
            </div>

            {/* 3. Teaching Capability */}
            <div>
              <h2 className="text-2xl font-bold text-gray-800 mb-4 pb-2 border-b-2 border-cyan-200">
                3. Teaching Capability
              </h2>
              <div className="space-y-6">
                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-2">Classes You Can Teach *</label>
                  <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
                    {classOptions.map((cls) => (
                      <label key={cls} className="flex items-center gap-2 cursor-pointer">
                        <input
                          type="checkbox"
                          checked={formData.classesCanTeach.includes(cls)}
                          onChange={() => setFormData({ ...formData, classesCanTeach: toggleArrayItem(formData.classesCanTeach, cls) })}
                          className="w-5 h-5 text-emerald-500 rounded"
                        />
                        <span className="text-gray-700 text-sm">{cls}</span>
                      </label>
                    ))}
                  </div>
                </div>
                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-2">Subjects You Can Teach *</label>
                  <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
                    {subjectOptions.map((subject) => (
                      <label key={subject} className="flex items-center gap-2 cursor-pointer">
                        <input
                          type="checkbox"
                          checked={formData.subjectsCanTeach.includes(subject)}
                          onChange={() => setFormData({ ...formData, subjectsCanTeach: toggleArrayItem(formData.subjectsCanTeach, subject) })}
                          className="w-5 h-5 text-emerald-500 rounded"
                        />
                        <span className="text-gray-700 text-sm">{subject}</span>
                      </label>
                    ))}
                  </div>
                </div>
              </div>
            </div>

            {/* 4. Availability & Charges */}
            <div>
              <h2 className="text-2xl font-bold text-gray-800 mb-4 pb-2 border-b-2 border-emerald-200">
                4. Availability & Charges
              </h2>
              <div className="space-y-4">
                <select
                  name="availableDays"
                  required
                  value={formData.availableDays}
                  onChange={(e) => setFormData({ ...formData, availableDays: e.target.value })}
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-emerald-500"
                >
                  <option value="">Select Available Days *</option>
                  <option value="Weekdays">Weekdays</option>
                  <option value="Weekends">Weekends</option>
                  <option value="All Days">All Days</option>
                </select>
                <input
                  name="expectedFees"
                  placeholder="Expected Fees (e.g., 500/hour) *"
                  type="text"
                  required
                  value={formData.expectedFees}
                  onChange={(e) => setFormData({ ...formData, expectedFees: e.target.value })}
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-emerald-500"
                />
              </div>
            </div>

            {/* 5. Extra Information */}
            <div>
              <h2 className="text-2xl font-bold text-gray-800 mb-4 pb-2 border-b-2 border-teal-200">
                5. Extra Information
              </h2>
              <div className="space-y-4">
                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-2">About Yourself</label>
                  <textarea
                    name="about"
                    value={formData.about}
                    onChange={(e) => setFormData({ ...formData, about: e.target.value })}
                    placeholder="Teaching style, strengths..."
                    rows={4}
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-emerald-500"
                  />
                </div>
              </div>
            </div>

            <button
              type="submit"
              disabled={isSubmitting}
              className="w-full bg-gradient-to-r from-emerald-500 to-teal-500 text-white py-4 rounded-lg font-bold text-lg hover:shadow-lg transition-shadow disabled:opacity-50"
            >
              {isSubmitting ? 'Submitting...' : 'Register as Tutor'}
            </button>
          </form>
        </div>
      </div>
    </div>
  );
}