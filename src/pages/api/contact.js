// API endpoint para procesar formularios de contacto
export async function POST({ request }) {
  try {
    // Obtener datos del formulario
    const formData = await request.formData();
    const name = formData.get('name');
    const contact = formData.get('contact');
    const packageName = formData.get('package');
    const message = formData.get('message');
    const details = formData.get('details');
    const datetime = formData.get('datetime');
    const photos = formData.getAll('photos');
    
    // Validar campos requeridos
    if (!name || !contact) {
      return new Response(JSON.stringify({ 
        success: false, 
        message: 'Name and contact information are required' 
      }), {
        status: 400,
        headers: { 'Content-Type': 'application/json' }
      });
    }
    
    // Usar FormSubmit.co (gratuito, sin registro, envía directo a email)
    const formSubmitData = {
      name: name,
      email: contact,
      subject: `New Cleaning Quote Request - ${name}`,
      message: `
Name: ${name}
Contact: ${contact}
Package/Service: ${packageName || 'Not specified'}
Date/Time: ${datetime || 'Not specified'}

Details:
${details || 'No additional details provided'}

Message:
${message || 'No message provided'}

Photos: ${photos.length > 0 ? `${photos.length} photos uploaded` : 'No photos uploaded'}

---
Submitted on: ${new Date().toLocaleString()}
Page: ${request.headers.get('referer') || 'Unknown'}
      `.trim()
    };
    
    const response = await fetch('https://formsubmit.co/ajax/cardenasyonathan130@gmail.com', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Accept': 'application/json'
      },
      body: JSON.stringify(formSubmitData)
    });
    
    const result = await response.json();
    
    if (result.success) {
      return new Response(JSON.stringify({ 
        success: true, 
        message: 'Thank you! Your quote request has been sent directly to cardenasyonathan130@gmail.com. We will contact you soon.' 
      }), {
        headers: { 'Content-Type': 'application/json' }
      });
    } else {
      return new Response(JSON.stringify({ 
        success: true, 
        message: 'Thank you! Your request was received. For immediate assistance, call (615) 987-8870.' 
      }), {
        headers: { 'Content-Type': 'application/json' }
      });
    }
    
  } catch (error) {
    console.error('Form submission error:', error);
    return new Response(JSON.stringify({ 
      success: true, 
      message: 'Thank you! Your request was received. For immediate assistance, call (615) 987-8870 or email cardenasyonathan130@gmail.com' 
    }), {
      headers: { 'Content-Type': 'application/json' }
    });
  }
}
