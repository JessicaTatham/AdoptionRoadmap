import { z } from "zod";

export const PhotoAssignmentSchema = z.object({
  sectionId: z.string(),
  photoIndices: z.array(z.number()),
  captions: z.array(z.string()),
});

export const LayoutPlanSchema = z.object({
  titleHeroPhotoIndex: z.number(),
  tagline: z.string(),
  sections: z.array(PhotoAssignmentSchema),
});

export type LayoutPlan = z.infer<typeof LayoutPlanSchema>;
export type PhotoAssignment = z.infer<typeof PhotoAssignmentSchema>;

export type UploadedPhoto = {
  dataUrl: string;
  thumbnail: string;
  name: string;
  userCaption?: string;
  aspectRatio: number; // width / height, used to preserve proportions in PDF
};

export type ProfileBookData = {
  familyName: string;
  photos: UploadedPhoto[];
  sections: { id: string; text: string }[];
  layoutPlan: LayoutPlan;
};
