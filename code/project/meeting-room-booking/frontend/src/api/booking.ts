import request from '@/utils/request'

export interface Booking {
  id: number
  roomId: number
  roomName?: string
  userId: number
  userName?: string
  bookingDate: string
  startTime: string
  endTime: string
  title: string
  attendeeCount?: number
  description?: string
  status: string
  createdAt?: string
  updatedAt?: string
}

export interface BookingForm {
  roomId: number
  bookingDate: string
  startTime: string
  endTime: string
  title: string
  attendeeCount?: number
  description?: string
}

export interface PageResult<T> {
  records: T[]
  total: number
  size: number
  current: number
  pages: number
}

export function getRooms() {
  return request.get<Array<{ id: number; name: string; location?: string; capacity: number; equipment?: string; status: string }>>('/rooms')
}

export function getMyBookings(page = 1, size = 10) {
  return request.get<PageResult<Booking>>('/bookings/my', { page, size })
}

export function getBookingById(id: number) {
  return request.get<Booking>(`/bookings/${id}`)
}

export function createBooking(data: BookingForm) {
  return request.post<Booking>('/bookings', data)
}

export function cancelBooking(id: number) {
  return request.delete(`/bookings/${id}`)
}

export function getAdminBookings(params?: { roomId?: number; date?: string; status?: string; page?: number; size?: number }) {
  return request.get<PageResult<Booking>>('/admin/bookings', params || {})
}

export function cancelAdminBooking(id: number) {
  return request.delete(`/admin/bookings/${id}`)
}
