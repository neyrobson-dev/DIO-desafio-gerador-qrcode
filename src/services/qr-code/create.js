import prompt from "prompt";
import handle from "./handle.js";
import PromptSchemaQrCode from "../../prompts-schema/prompt-schema-qrcode.js";

async function createQrCode() {
  prompt.get(PromptSchemaQrCode, handle);

  prompt.start();
}

export default createQrCode;
