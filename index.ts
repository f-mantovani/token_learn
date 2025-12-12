import { server } from "./src/index";

const PORT = process.env.PORT || 3000;

export const app = server.listen(PORT, () => {
  console.log(`Server is listening at ${PORT}`);
});
