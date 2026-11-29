const emptyShim = {
  sanitize: (input: string) =>
    typeof input === "string" ? input.replace(/<[^>]*>?/gm, "") : "",
};

export default emptyShim;


