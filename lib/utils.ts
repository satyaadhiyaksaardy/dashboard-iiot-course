import { clsx, type ClassValue } from "clsx"
import { twMerge } from "tailwind-merge"

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs))
}

// Simple asset path helper - no prefix needed
export function getAssetPath(path: string): string {
  return path
}

// Simple navigation path helper - no prefix needed
export function getNavPath(path: string): string {
  return path
}
