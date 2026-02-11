// Configuration constants for the application

export const SHEET_CSV_URL = process.env.NEXT_PUBLIC_SHEET_CSV_URL || 
  "https://docs.google.com/spreadsheets/d/e/2PACX-1vSJ-OXuXcqNR_DbGYBtpsaGzB_SekiFJQzaSZMw2cJLASH0WplJwOC-xgRzLsZUxyGBvMa6XaosIUOi/pub?output=csv"

export const GOOGLE_FORM_URL = process.env.NEXT_PUBLIC_GOOGLE_FORM_URL || 
  "https://docs.google.com/forms/d/e/1FAIpQLSeA9uGsUaxKsVxhUsA6_sk0DyxIXSd7pLBmaaYxSKmKKXbLvw/viewform"

export const CACHE_REVALIDATION_TIME = 60 // seconds

export const SITE_CONFIG = {
  name: "CampusVault",
  description: "Your one-stop destination for exam preparation. Access thousands of question papers and notes.",
  url: "https://campus-vault.vercel.app",
} as const
