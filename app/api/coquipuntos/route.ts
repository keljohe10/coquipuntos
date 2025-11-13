import { NextRequest, NextResponse } from 'next/server'
import connectDB from '@/lib/mongodb'
import Coquipuntos from '@/models/Coquipuntos'

export async function GET() {
  try {
    await connectDB()
    
    let coquipuntos = await Coquipuntos.findOne()
    
    if (!coquipuntos) {
      coquipuntos = await Coquipuntos.create({ count: 0 })
    }
    
    return NextResponse.json({ count: coquipuntos.count })
  } catch (error) {
    console.error('Error fetching coquipuntos:', error)
    return NextResponse.json(
      { error: 'Error al obtener coquipuntos' },
      { status: 500 }
    )
  }
}

export async function POST() {
  try {
    await connectDB()
    
    let coquipuntos = await Coquipuntos.findOne()
    
    if (!coquipuntos) {
      coquipuntos = await Coquipuntos.create({ count: 1 })
    } else {
      coquipuntos.count += 1
      await coquipuntos.save()
    }
    
    return NextResponse.json({ 
      count: coquipuntos.count,
      success: true 
    })
  } catch (error) {
    console.error('Error incrementing coquipuntos:', error)
    return NextResponse.json(
      { error: 'Error al incrementar coquipuntos' },
      { status: 500 }
    )
  }
}

