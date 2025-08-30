import chalk from "chalk";
import qr from "qrcode-terminal";

async function handle(err, choose) {
  if (err) {
    console.log("error on application");
    return;
  }

  const isSmall = choose.type == 2;
  qr.generate(choose.link, { small: isSmall }, (qrcode) => {
    console.log(chalk.green("QRCode gerado com sucesso:\n"));
    console.log(chalk.green(qrcode));
  });
}

export default handle;
