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
