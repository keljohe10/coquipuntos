import mongoose, { Schema, Document, Model } from 'mongoose'

export interface ICoquipuntos extends Document {
  count: number
  updatedAt: Date
}

const CoquipuntosSchema: Schema = new Schema(
  {
    count: {
      type: Number,
      default: 0,
      required: true,
    },
  },
  {
    timestamps: true,
  }
)

const Coquipuntos: Model<ICoquipuntos> =
  mongoose.models.Coquipuntos ||
  mongoose.model<ICoquipuntos>('Coquipuntos', CoquipuntosSchema)

export default Coquipuntos

