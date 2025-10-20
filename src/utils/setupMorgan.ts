import moment from "moment-timezone";
import morgan from "morgan";
import fs from "fs";
import path from "path";

export const setupMorgan = ({ fileName }: { fileName: string }) => {
  const accessLogStream = fs.createWriteStream(
    path.join(__dirname, "..", "logs", `${fileName}.log`),
    { flags: "a" }
  );

  const TIMEZONE = "America/Sao_Paulo";

  morgan.token("local-date", () => {
    return moment().tz(TIMEZONE).format("DD/MMM/YYYY:HH:mm:ss ZZ");
  });

  return morgan(
    ':remote-addr - :remote-user [:local-date] ":method :url HTTP/:http-version" :status :res[content-length] ":referrer" ":user-agent"',
    {
      stream: accessLogStream,
    }
  );
};
