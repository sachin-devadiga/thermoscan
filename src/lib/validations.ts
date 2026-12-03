import { z } from "zod";
import { serviceIds } from "@/data/services";

export const propertyTypeValues = [
  "House",
  "Apartment",
  "Commercial property",
  "Office or retail unit",
  "Other",
] as const;

export const inspectionEnquirySchema = z.object({
  fullName: z
    .string()
    .trim()
    .min(2, { message: "Please enter your full name." })
    .max(80, { message: "Name cannot be longer than 80 characters." }),
  email: z
    .string()
    .trim()
    .toLowerCase()
    .email({ message: "Please enter a valid email address." })
    .max(120, { message: "Email cannot be longer than 120 characters." }),
  phoneNumber: z
    .string()
    .trim()
    .min(7, { message: "Please enter a phone number with an area or country code." })
    .max(24, { message: "Phone number cannot be longer than 24 characters." })
    .regex(/^[+()\d][\d\s().-]{5,23}$/, {
      message: "Use digits, spaces and + ( ) - only.",
    }),
  propertyType: z.enum(propertyTypeValues, {
    message: "Please select a property type.",
  }),
  serviceId: z.enum(serviceIds, {
    message: "Please select the survey you are interested in.",
  }),
  propertyLocation: z
    .string()
    .trim()
    .min(2, { message: "Please add a town, postcode or area." })
    .max(150, { message: "Location cannot be longer than 150 characters." }),
  message: z
    .string()
    .trim()
    .min(10, {
      message: "Please describe the issue in at least 10 characters.",
    })
    .max(1500, { message: "Message cannot exceed 1,500 characters." }),
  consent: z.boolean().refine((value) => value === true, {
    message: "Please confirm that you agree to the privacy notice.",
  }),
  // Hidden field used by the spam trap. A real visitor should never complete it.
  website: z.string().max(0, { message: "Submission rejected." }).optional(),
});

export type InspectionEnquiryInput = z.infer<typeof inspectionEnquirySchema>;
