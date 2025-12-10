import chalk from "chalk";

const mainPrompt = [
    {
        name: "select",
        description: chalk.yellowBright.bold("Escola a ferramenta \n(1- QRCODE \n(2 - PASSWORD"),
        pattern: /^[1-2]+$/, //RegEx
        message: "Escolha apenas entre 1 ou 2",
        required: true,
    }
]

export default mainPrompt;