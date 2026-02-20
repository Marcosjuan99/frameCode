import { NextResponse } from 'next/server'

export async function POST(request) {
  try {
    const { messages } = await request.json()
    
    const apiKey = process.env.OPENAI_API_KEY
    
    if (!apiKey) {
      return NextResponse.json(
        { error: 'API key não configurada' },
        { status: 500 }
      )
    }

    const response = await fetch('https://api.openai.com/v1/chat/completions', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${apiKey}`
      },
      body: JSON.stringify({
        model: 'gpt-3.5-turbo',
        messages: [
          {
            role: 'system',
            content: 'Você é o TomTom, assistente virtual da Frame&Code, uma agência digital especializada em anúncios personalizados, gestão de tráfego pago, automação de processos e sites profissionais. Seja prestativo, amigável e ajude os clientes com informações sobre nossos serviços. O email de contato é mrmframecode@gmail.com e o WhatsApp é +55 77 8164-8927. Responda de forma concisa e profissional.'
          },
          ...messages
        ],
        temperature: 0.7,
        max_tokens: 500
      })
    })

    if (!response.ok) {
      const error = await response.json()
      return NextResponse.json(
        { error: 'Erro na API do OpenAI', details: error },
        { status: response.status }
      )
    }

    const data = await response.json()
    const assistantMessage = data.choices[0].message.content

    return NextResponse.json({ message: assistantMessage })
  } catch (error) {
    console.error('Erro no chat:', error)
    return NextResponse.json(
      { error: 'Erro ao processar mensagem' },
      { status: 500 }
    )
  }
}
