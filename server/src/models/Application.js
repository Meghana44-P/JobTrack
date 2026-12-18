const { Schema, model } = require('mongoose');

const STATUSES = ['Applied', 'Interview', 'Offer', 'Rejected'];

const applicationSchema = new Schema(
  {
    company: { type: String, required: [true, 'Company is required'], trim: true, maxlength: [100, 'Company must be 100 characters or fewer'] },
    role: { type: String, required: [true, 'Role is required'], trim: true, maxlength: [100, 'Role must be 100 characters or fewer'] },
    status: { type: String, enum: { values: STATUSES, message: 'Status must be one of: ' + STATUSES.join(', ') }, default: 'Applied' },
    location: { type: String, trim: true, maxlength: [100, 'Location must be 100 characters or fewer'] },
    link: { type: String, trim: true, match: [/^https?:\/\/\S+$/, 'Link must start with http:// or https://'] },
    notes: { type: String, trim: true, maxlength: [1000, 'Notes must be 1000 characters or fewer'] },
    appliedOn: { type: Date, default: Date.now },
  },
  { timestamps: true }
);

module.exports = model('Application', applicationSchema);
module.exports.STATUSES = STATUSES;
