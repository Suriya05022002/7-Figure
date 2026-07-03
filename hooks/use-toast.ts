export interface Toast {
  title?: string
  description?: string
}

let toastCount = 0

export function toast(props: Toast) {
  toastCount++
  const id = toastCount
  
  // Create a simple toast element
  const toastEl = document.createElement('div')
  toastEl.id = `toast-${id}`
  toastEl.style.cssText = `
    position: fixed;
    bottom: 24px;
    right: 24px;
    background: white;
    border: 1px solid #e5e7eb;
    border-radius: 8px;
    padding: 16px;
    box-shadow: 0 4px 12px rgba(0, 0, 0, 0.1);
    z-index: 50;
    max-width: 400px;
    animation: slideIn 0.3s ease-out;
  `
  
  if (props.title) {
    const title = document.createElement('div')
    title.style.cssText = 'font-weight: 600; margin-bottom: 4px;'
    title.textContent = props.title
    toastEl.appendChild(title)
  }
  
  if (props.description) {
    const desc = document.createElement('div')
    desc.style.cssText = 'font-size: 14px; color: #6b7280;'
    desc.textContent = props.description
    toastEl.appendChild(desc)
  }
  
  document.body.appendChild(toastEl)
  
  // Add animation keyframes if not already present
  if (!document.querySelector('style[data-toast-animation]')) {
    const style = document.createElement('style')
    style.setAttribute('data-toast-animation', 'true')
    style.textContent = `
      @keyframes slideIn {
        from {
          transform: translateX(400px);
          opacity: 0;
        }
        to {
          transform: translateX(0);
          opacity: 1;
        }
      }
      @keyframes slideOut {
        from {
          transform: translateX(0);
          opacity: 1;
        }
        to {
          transform: translateX(400px);
          opacity: 0;
        }
      }
    `
    document.head.appendChild(style)
  }
  
  // Auto-remove after 3 seconds
  setTimeout(() => {
    const el = document.getElementById(`toast-${id}`)
    if (el) {
      el.style.animation = 'slideOut 0.3s ease-out'
      setTimeout(() => el.remove(), 300)
    }
  }, 3000)
}
