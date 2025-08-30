import prompt from "prompt";
import createQrCode from "./services/qr-code/create.js";
import createPassword from "./services/password/create.js";
import promptSchemaMain from "./prompts-schema/prompt-schema-main.js";

async function main() {
  prompt.get(promptSchemaMain, async (error, choose) => {
    if (err) {
      console.log("error on application");
      return;
    }

    if (choose.select == 1) await createQrCode();
    if (choose.select == 2) await createPassword();
  });

  prompt.start();
}

main();
