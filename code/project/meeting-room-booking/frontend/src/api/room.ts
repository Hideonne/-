import request from '@/utils/request'

export interface MeetingRoom {
  id: number
  name: string
  location?: string
  capacity: number
  equipment?: string
  status: string
  description?: string
  createdAt?: string
  updatedAt?: string
}

export interface MeetingRoomForm {
  name: string
  location?: string
  capacity: number
  equipment?: string
  status: string
  description?: string
}

export function getAdminRooms() {
  return request.get<MeetingRoom[]>('/admin/rooms')
}

export function getAdminRoomById(id: number) {
  return request.get<MeetingRoom>(`/admin/rooms/${id}`)
}

export function createRoom(data: MeetingRoomForm) {
  return request.post<MeetingRoom>('/admin/rooms', data)
}

export function updateRoom(id: number, data: MeetingRoomForm) {
  return request.put<MeetingRoom>(`/admin/rooms/${id}`, data)
}

export function deleteRoom(id: number) {
  return request.delete(`/admin/rooms/${id}`)
}
