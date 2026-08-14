export const LIMITS = {
  username: { min: 3, max: 20 },
  groupName: { min: 2, max: 40 },
  groupDescription: { max: 160 },
  postContent: { min: 1, max: 1000 },
  eventTitle: { min: 1, max: 80 },
  eventDescription: { max: 1000 },
  commentContent: { min: 1, max: 500 },
  imageMaxBytes: 2 * 1024 * 1024, // 2MB
  imageMaxSide: 1600,
} as const;

export function validateGroupName(name: string): string | null {
  const len = name.trim().length;
  if (len < LIMITS.groupName.min || len > LIMITS.groupName.max) {
    return `El nombre debe tener entre ${LIMITS.groupName.min} y ${LIMITS.groupName.max} caracteres.`;
  }
  return null;
}

export function validateGroupDescription(desc: string): string | null {
  if (desc.length > LIMITS.groupDescription.max) {
    return `La descripción no puede superar los ${LIMITS.groupDescription.max} caracteres.`;
  }
  return null;
}

export function validatePostContent(content: string): string | null {
  const len = content.trim().length;
  if (len < LIMITS.postContent.min || len > LIMITS.postContent.max) {
    return `El texto debe tener entre ${LIMITS.postContent.min} y ${LIMITS.postContent.max} caracteres.`;
  }
  return null;
}

export function validateEventTitle(title: string): string | null {
  const len = title.trim().length;
  if (len < LIMITS.eventTitle.min || len > LIMITS.eventTitle.max) {
    return `El título debe tener entre ${LIMITS.eventTitle.min} y ${LIMITS.eventTitle.max} caracteres.`;
  }
  return null;
}

export function validateEventDate(dateStr: string): string | null {
  const date = new Date(`${dateStr}T00:00:00`);
  const today = new Date();
  today.setHours(0, 0, 0, 0);
  if (date < today) {
    return "La fecha debe ser hoy o posterior.";
  }
  return null;
}

export function validateImageFile(file: File): string | null {
  if (!["image/jpeg", "image/png"].includes(file.type)) {
    return "La imagen debe ser JPEG o PNG.";
  }
  if (file.size > LIMITS.imageMaxBytes) {
    return "La imagen no puede superar los 2MB.";
  }
  return null;
}
