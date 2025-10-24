const form = document.querySelector('form')
const info = document.querySelector('.ip-info-con')

async function geoIp(ipAddress = '') {
    try {
        const res = await fetch(`https://geo.ipify.org/api/v2/country,city?apiKey=at_Bc3DGumuZ7Y1tBOj1x7wfB3cw6iBB&ipAddress=${ipAddress} `)

        const result = await res.json()
        displayIp(result)
        // console.log(result);

        if (result.code === 422) {
            info.innerHTML = `<p class='ip-error'> invalid ip address or domain</p>
            `
            return
        }

        // console.log(ipAddress);
        

        // info.innerHTML = `
        //     <div>
        //         <p>ip address</p>
        //         <h3>${result.ip}</h3>
        //     </div>
        //     <div>
        //         <p>location</p>
        //         <h3>${result.location.region}, ${result.location.country}, ${result.as.asn}</h3>
        //     </div>
        //     <div>
        //         <p>timezone</p>
        //         <h3>${result.location.timezone}</h3>
        //     </div>
        //     <div>
        //         <p>isp</p>
        //         <h3>${result.isp}</h3>
        //     </div>
        // `

    } catch (err) {
        console.error('error', err)
        info.innerHTML = `<p class='ip-error'>something went wrong, try again</p>`

    }
}

// const map = document.querySelector('.map')
let map = L.map('map').setView([0, 0], 3)


L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
    attribution: '&copy; OpenStreetMap contributors'
}).addTo(map);

let marker


function displayIp(ip) {


    info.innerHTML = `
              <div>
                  <p>ip address</p>
                  <h3>${ip.ip}</h3>
              </div>
              <div>
                  <p>location</p>
                  <h3>${ip.location.region || ''}, ${ip.location.country || ''}, ${ip.as.asn || ''}</h3>
              </div>
              <div>
                  <p>timezone</p>
                  <h3>UTC ${ip.location.timezone}</h3>
              </div>
              <div>
                  <p>isp</p>
                  <h3>${ip.isp}</h3>
              </div>
          `

    //map update
    const lat = ip.location.lat
    const lng = ip.location.lng

    map.setView([lat, lng], 13)

    if (marker) {
        map.removeLayer(marker)
    }

    marker = L.marker([lat, lng]).addTo(map)
        .bindPopup(`<b>${ip.ip}</b>, ${ip.location.country}`)
        .openPopup();
        


}

geoIp()

form.addEventListener('submit', (e) => {
    e.preventDefault()
    const domain = form.elements.domain.value.trim()
    const domainInput = form.elements.domain
    let hasError = false

    let domainError = ''

    if (!domain) {
        domainError = 'this field is required'
        domainInput.classList.add('error')
        hasError = true
    } else {
        domainInput.classList.remove('error')
        info.style.display = 'flex'

        geoIp(domain)
    }

    document.getElementById('domain-error').textContent = domainError

})



