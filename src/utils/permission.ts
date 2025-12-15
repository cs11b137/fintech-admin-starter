export type PermissionRequirement = string | string[]

export function hasPermission(userPermissions: string[], required?: PermissionRequirement) {
  if (!required) return true
  if (Array.isArray(required)) {
    return required.some((p) => userPermissions.includes(p))
  }
  return userPermissions.includes(required)
}

