"use server";

export const postAboutMe = async (data) => {
  const response = await fetch(
    `${process.env.NEXT_PUBLIC_URL}/api/postAboutMe`,
    {
      method: "POST",
      body: JSON.stringify(data),
      headers: {
        "Content-Type": "application/json",
      },
    },
  );
  return response.json();
};

export const postStack = async (data) => {
  const response = await fetch(`${process.env.NEXT_PUBLIC_URL}/api/postStack`, {
    method: "POST",
    body: JSON.stringify(data),
    headers: {
      "Content-Type": "application/json",
    },
  });
  return response.json();
};

export const postProjects = async (data) => {
  const response = await fetch(
    `${process.env.NEXT_PUBLIC_URL}/api/postProjects`,
    {
      method: "POST",
      body: JSON.stringify(data),
      headers: {
        "Content-Type": "application/json",
      },
    },
  );
  return response.json();
};

export const postEducation = async (data) => {
  const response = await fetch(
    `${process.env.NEXT_PUBLIC_URL}/api/postEducation`,
    {
      method: "POST",
      body: JSON.stringify(data),
      headers: {
        "Content-Type": "application/json",
      },
    },
  );
  return response.json();
};

export const postCertificates = async (data) => {
  const response = await fetch(
    `${process.env.NEXT_PUBLIC_URL}/api/postCertificates`,
    {
      method: "POST",
      body: JSON.stringify(data),
      headers: {
        "Content-Type": "application/json",
      },
    },
  );
  return response.json();
};
