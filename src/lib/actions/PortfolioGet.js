"use server";

export const getAboutMe = async () => {
  const response = await fetch(
    `${process.env.NEXT_PUBLIC_URL}/api/getAboutMe`,
    {
      method: "GET",
      headers: {
        "Content-Type": "application/json",
      },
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
  });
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
    },
  );
  return response.json();
};
