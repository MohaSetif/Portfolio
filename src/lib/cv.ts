const cvFiles = import.meta.glob("../assets/*.{pdf,PDF}", {
  eager: true,
  as: "url",
});

export const cvUrl: string | undefined = Object.values(cvFiles)[0];
export const cvDownloadName = "Mohamed_Khalil_Bourouba_CV.pdf";
