export type MarketState = 'open' | 'break' | 'closed'

export interface MarketStatus {
  state: MarketState
  label: string
  detail: string
}

/** Returns current time as { day, hour, minute } in WIB (UTC+7) */
function nowWIB() {
  const now = new Date()
  const wib = new Date(now.toLocaleString('en-US', { timeZone: 'Asia/Jakarta' }))
  return {
    day: wib.getDay(),   // 0 = Sun, 1 = Mon … 6 = Sat
    hour: wib.getHours(),
    minute: wib.getMinutes(),
  }
}

function toMinutes(hour: number, minute: number) {
  return hour * 60 + minute
}

export function getIDXMarketStatus(): MarketStatus {
  const { day, hour, minute } = nowWIB()
  const t = toMinutes(hour, minute)

  // Weekend
  if (day === 0 || day === 6) {
    return {
      state: 'closed',
      label: 'Pasar Tutup',
      detail: 'BEI tidak beroperasi pada hari Sabtu & Minggu.',
    }
  }

  const isFriday = day === 5

  // Session windows (in minutes since midnight)
  const s1Open  = toMinutes(9, 0)
  const s1Close = isFriday ? toMinutes(11, 30) : toMinutes(12, 0)
  const breakEnd = isFriday ? toMinutes(14, 0) : toMinutes(13, 30)
  const s2Close = isFriday ? toMinutes(16, 30) : toMinutes(16, 0)

  if (t >= s1Open && t < s1Close) {
    return { state: 'open', label: 'Sesi I', detail: 'Pasar sedang berlangsung.' }
  }

  if (t >= s1Close && t < breakEnd) {
    return {
      state: 'break',
      label: 'Istirahat Sesi',
      detail: `Sesi II dibuka pukul ${isFriday ? '14.00' : '13.30'} WIB.`,
    }
  }

  if (t >= breakEnd && t < s2Close) {
    return { state: 'open', label: 'Sesi II', detail: 'Pasar sedang berlangsung.' }
  }

  // Before open
  if (t < s1Open) {
    return {
      state: 'closed',
      label: 'Belum Buka',
      detail: 'Pasar akan dibuka pukul 09.00 WIB.',
    }
  }

  // After close
  return {
    state: 'closed',
    label: 'Pasar Tutup',
    detail: 'Harga yang ditampilkan adalah harga penutupan terakhir.',
  }
}
