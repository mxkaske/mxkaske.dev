import { defineEnv } from "hamur";

export default defineEnv({
  VERCEL_GIT_COMMIT_SHA: {
    public: true,
    static: true,
    default: "",
    description: "Set by Vercel at build time: the commit the footer names",
  },
});
