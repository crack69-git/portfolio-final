"use server";

export const getSingleProject = async (id) => {
  const response = await fetch(
    `${process.env.NEXT_PUBLIC_URL}/api/getSingleProjects/${id}`,
    {
      method: "GET",
      headers: {
        "Content-Type": "application/json",
      },
      cache: "no-store",
    },
  );
  return response.json();
};

export const getLimitStack = async () => {
  const response = await fetch(
    `${process.env.NEXT_PUBLIC_URL}/api/getLimitStack`,
    {
      method: "GET",
      headers: {
        "Content-Type": "application/json",
      },
      cache: "no-store",
    },
  );
  return response.json();
};

export const getAboutMe = async () => {
  const response = await fetch(
    `${process.env.NEXT_PUBLIC_URL}/api/getAboutMe`,
    {
      method: "GET",
      headers: {
        "Content-Type": "application/json",
      },
      cache: "no-store",
    },
  );
  return response.json();
};

export const getStack = async () => {
  const response = await fetch(`${process.env.NEXT_PUBLIC_URL}/api/getStack`, {
    method: "GET",
    headers: {
      "Content-Type": "application/json",
    },
    cache: "no-store",
  });
  return response.json();
};

export const getFrontendSkills = async () => {
  const response = await fetch(
    `${process.env.NEXT_PUBLIC_URL}/api/getStack/frontend`,
    {
      method: "GET",
      headers: {
        "Content-Type": "application/json",
      },
      cache: "no-store",
    },
  );
  return response.json();
};

export const getBackendSkills = async () => {
  const response = await fetch(
    `${process.env.NEXT_PUBLIC_URL}/api/getStack/backend`,
    {
      method: "GET",
      headers: {
        "Content-Type": "application/json",
      },
      cache: "no-store",
    },
  );
  return response.json();
};

export const getDatabase = async () => {
  const response = await fetch(
    `${process.env.NEXT_PUBLIC_URL}/api/getDatabase`,
    {
      method: "GET",
      headers: {
        "Content-Type": "application/json",
      },
      cache: "no-store",
    },
  );
  return response.json();
};

export const getSecurity = async () => {
  const response = await fetch(
    `${process.env.NEXT_PUBLIC_URL}/api/getStack/security`,
    {
      method: "GET",
      headers: {
        "Content-Type": "application/json",
      },
      cache: "no-store",
    },
  );
  return response.json();
};
export const getOthers = async () => {
  const response = await fetch(
    `${process.env.NEXT_PUBLIC_URL}/api/getStack/others`,
    {
      method: "GET",
      headers: {
        "Content-Type": "application/json",
      },
      cache: "no-store",
    },
  );
  return response.json();
};

export const getProjects = async () => {
  const response = await fetch(
    `${process.env.NEXT_PUBLIC_URL}/api/getProjects`,
    {
      method: "GET",
      headers: {
        "Content-Type": "application/json",
      },
      cache: "no-store",
    },
  );
  return response.json();
};

export const getEducation = async () => {
  const response = await fetch(
    `${process.env.NEXT_PUBLIC_URL}/api/getEducation`,
    {
      method: "GET",
      headers: {
        "Content-Type": "application/json",
      },
      cache: "no-store",
    },
  );
  return response.json();
};
export const getAcademicCertificates = async () => {
  const response = await fetch(
    `${process.env.NEXT_PUBLIC_URL}/api/getAcademicCertificates`,
    {
      method: "GET",
      headers: {
        "Content-Type": "application/json",
      },
      cache: "no-store",
    },
  );
  return response.json();
};

export const getCPCertificates = async () => {
  const response = await fetch(
    `${process.env.NEXT_PUBLIC_URL}/api/getCPCertificates`,
    {
      method: "GET",
      headers: {
        "Content-Type": "application/json",
      },
      cache: "no-store",
    },
  );
  return response.json();
};

// getCertificates
export const getCertificates = async () => {
  const response = await fetch(
    `${process.env.NEXT_PUBLIC_URL}/api/getCertificates`,
    {
      method: "GET",
      headers: {
        "Content-Type": "application/json",
      },
      cache: "no-store",
    },
  );
  return response.json();
};
