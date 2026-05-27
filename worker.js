addEventListener('fetch', event => {
  event.respondWith(handleRequest(event.request))
})

async function handleRequest(request) {
  const url = new URL(request.url)
  
  // 1. เปลี่ยน URL ปลายทางที่คุณต้องการดึงเนื้อหามาแสดงที่นี่
  const TARGET_URL = "https://onemorething.webflow.io/" 

  const targetUrl = new URL(TARGET_URL)
  
  // เปลียน Host และคัดลอก Path ของ URL เดิมมาใส่ต่อท้าย
  url.hostname = targetUrl.hostname
  url.protocol = targetUrl.protocol
  url.port = targetUrl.port

  // 2. สร้าง Request ใหม่ส่งไปยังเป้าหมาย โดยยังคงรักษา Method, Headers และ Body ไว้เหมือนเดิม
  let newRequest = new Request(url, request)
  
  // ตั้งค่า Header ให้เว็บปลายทางเข้าใจว่าเรียกมาจากระบบปกติ (ป้องกันการบล็อก)
  newRequest.headers.set('Host', targetUrl.hostname)

  // 3. ไปดึงข้อมูลจากเว็บปลายทางมา
  let response = await fetch(newRequest)
  
  // ส่งข้อมูลกลับไปให้ผู้ใช้งานเบราว์เซอร์
  return response
}
