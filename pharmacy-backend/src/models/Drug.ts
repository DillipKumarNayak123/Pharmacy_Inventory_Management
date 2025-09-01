import mongoose, { Document, Schema } from 'mongoose';

export interface IDrug extends Document {
  drugName: string;
  category: string;
  manufacturer: string;
  batchNumber: string;
  quantity: number;
  price: number;
  costPrice: number;
  sellingPrice: number;
  lowStockThreshold: number;
  expirationDate: Date;
  dateAdded: Date;
  lastUpdated: Date;
  isActive: boolean;
  description: string;
  barcode: string;
  location: string;
  createdBy: mongoose.Types.ObjectId;
  updatedBy: mongoose.Types.ObjectId;
}

const drugSchema = new Schema<IDrug>({
  drugName: {
    type: String,
    required: true,
    trim: true
  },
  category: {
    type: String,
    required: true,
    trim: true
  },
  manufacturer: {
    type: String,
    required: true,
    trim: true
  },
  batchNumber: {
    type: String,
    required: true,
    trim: true
  },
  quantity: {
    type: Number,
    required: true,
    min: 0
  },
  price: {
    type: Number,
    required: true,
    min: 0
  },
  costPrice: {
    type: Number,
    required: true,
    min: 0
  },
  sellingPrice: {
    type: Number,
    required: true,
    min: 0
  },
  lowStockThreshold: {
    type: Number,
    default: 10,
    min: 0
  },
  expirationDate: {
    type: Date,
    required: true
  },
  dateAdded: {
    type: Date,
    default: Date.now
  },
  lastUpdated: {
    type: Date,
    default: Date.now
  },
  isActive: {
    type: Boolean,
    default: true
  },
  description: {
    type: String,
    trim: true
  },
  barcode: {
    type: String,
    trim: true
  },
  location: {
    type: String,
    trim: true
  },
  createdBy: {
    type: Schema.Types.ObjectId,
    ref: 'User',
    required: true
  },
  updatedBy: {
    type: Schema.Types.ObjectId,
    ref: 'User',
    required: true
  }
});

// Update lastUpdated field before saving
drugSchema.pre('save', function(next) {
  this.lastUpdated = new Date();
  next();
});

export const Drug = mongoose.model<IDrug>('Drug', drugSchema);