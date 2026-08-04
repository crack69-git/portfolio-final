"use server";

export const deleteStack = async (id) => {
  const res = await fetch(
    `${process.env.NEXT_PUBLIC_URL}/api/deleteStack/${id}`,
    {
      method: "DELETE",
      headers: {
        "Content-Type": "application/json",
      },
    },
  );
  return res.json();
};

export const DeleteEducation = async (id) => {
  const res = await fetch(
    `${process.env.NEXT_PUBLIC_URL}/api/deleteEducation/${id}`,
    {
      method: "DELETE",
      headers: {
        "Content-Type": "application/json",
      },
    },
  );
  return res.json();
};

export const deleteCertificates = async (id) => {
  const res = await fetch(
    `${process.env.NEXT_PUBLIC_URL}/api/deleteCertificates/${id}`,
    {
      method: "DELETE",
      headers: {
        "Content-Type": "application/json",
      },
    },
  );
  return res.json();
};

export const deleteProjects = async (id) => {
  console.log("Deleting project with ID:", id); // Log the ID being deleted
  const res = await fetch(
    `${process.env.NEXT_PUBLIC_URL}/api/deleteProjects/${id}`,
    {
      method: "DELETE",
      headers: {
        "Content-Type": "application/json",
      },
    },
  );
  return res.json();
};
