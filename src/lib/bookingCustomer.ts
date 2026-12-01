// Helpers for displaying booking customer info.
// Account bookings have a linked `user`; guest bookings store contact details
// in `specialRequests` as: "Contact: Name | Phone: ... | Email: ...".

interface BookingLike {
  user: { name: string; email: string } | null;
  specialRequests: string | null;
}

function parseGuestContact(specialRequests: string | null) {
  if (!specialRequests) return { name: null as string | null, email: null as string | null };
  const contactPart = specialRequests.split(' — ')[0] || '';
  const nameMatch = contactPart.match(/Contact:\s*([^|]+)/);
  const emailMatch = contactPart.match(/Email:\s*([^|]+)/);
  return {
    name: nameMatch ? nameMatch[1].trim() : null,
    email: emailMatch ? emailMatch[1].trim() : null,
  };
}

// Returns a display label for the booking's customer (account or guest).
export function getBookingCustomerName(booking: BookingLike): string {
  if (booking.user?.name) return booking.user.name;
  const guest = parseGuestContact(booking.specialRequests);
  return guest.name || 'Guest';
}

// Returns the customer email if available (account or guest), else null.
export function getBookingCustomerEmail(booking: BookingLike): string | null {
  if (booking.user?.email) return booking.user.email;
  return parseGuestContact(booking.specialRequests).email;
}
