export const routerPage = {
  // Public
  invitationPage: ({ slug }: { slug: string }) => `/${slug}`,

  // Auth
  homepage: "/",
  signin: "/auth/signin",
  signup: "/auth/signup",
  forgetPassword: "/auth/forget-password",
  register: "/auth/register",

  // Set-up
  createInvitation: "/setup/create-invitation",

  // Dashboard routes
  dashboardSummary: "/dashboard/summary",
  dashboardInvitation: "/dashboard/invitation",
  dashboardTransaction: "/dashboard/transaction",
  dashboardCustomerService: "/dashboard/customer-service",

  // Dashboard invitation detail
  detailInvitation: ({ id }: { id: string }) => `/dashboard/invitation/${id}`,
  detailInvitationBrideGroom: ({ id }: { id: string }) =>
    `/dashboard/invitation/${id}/bridegroom`,
  detailInvitationTheme: ({ id }: { id: string }) =>
    `/dashboard/invitation/${id}/theme`,
  detailInvitationSchedule: ({ id }: { id: string }) =>
    `/dashboard/invitation/${id}/schedule`,
  detailInvitationGallery: ({ id }: { id: string }) =>
    `/dashboard/invitation/${id}/gallery`,
  detailInvitationMusic: ({ id }: { id: string }) =>
    `/dashboard/invitation/${id}/music`,
  detailInvitationWish: ({ id }: { id: string }) =>
    `/dashboard/invitation/${id}/wish`,
  detailInvitationGift: ({ id }: { id: string }) =>
    `/dashboard/invitation/${id}/gift`,
  detailInvitationRsvp: ({ id }: { id: string }) =>
    `/dashboard/invitation/${id}/rsvp`,
  detailInvitationStreaming: ({ id }: { id: string }) =>
    `/dashboard/invitation/${id}/streaming`,
  detailInvitationLoveStory: ({ id }: { id: string }) =>
    `/dashboard/invitation/${id}/love-story`,
  detailInvitationInstagramStory: ({ id }: { id: string }) =>
    `/dashboard/invitation/${id}/instagram-story`,
  detailInvitationQuote: ({ id }: { id: string }) =>
    `/dashboard/invitation/${id}/quote`,
  detailInvitationSetting: ({ id }: { id: string }) =>
    `/dashboard/invitation/${id}/setting`,
  detailInvitationGuestBook: ({ id }: { id: string }) =>
    `/dashboard/invitation/${id}/guest-book`,
};

export type RouterPage = keyof typeof routerPage;
