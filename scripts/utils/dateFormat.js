import dayjs from 'https://unpkg.com/supersimpledev@8.5.0/dayjs/esm/index.js'

function isWeekend(date) {
    let dateFormat = date.format('dddd')
    if (dateFormat === 'Saturday' || dateFormat === 'Sunday') {
        return true;
    } else {
        return false
    }

}

export default isWeekend;