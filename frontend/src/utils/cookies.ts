const setFullNameCookie = (fullName: string) => {
  const d = new Date();
  d.setTime(d.getTime() + 1 * 24 * 60 * 60 * 1000); // 1 day in milliseconds
  document.cookie = `full_name=${encodeURIComponent(fullName)}; expires=${d.toUTCString()}; path=/; SameSite=Lax`;
};

const getFullNameFromCookie = () => {
  const cookies = decodeURIComponent(document.cookie);
  const array = cookies.split("; ");
  const index = array.findIndex(
    (element) => element.split("=")[0] === "full_name",
  );
  let value;
  if (!((array.length == 1 && array[0] == "") || index == -1))
    value = array[index].split("=")[1];
  else value = "";
  return value;
};

const clearFullNameCookie = () => {
  document.cookie =
    "full_name=; expires=Thu, 01 Jan 1970 00:00:00 GMT; path=/; SameSite=Lax";
};

export { setFullNameCookie, getFullNameFromCookie, clearFullNameCookie };
