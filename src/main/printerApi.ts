import PDFDocument, { rotate } from "pdfkit"
import * as fs from "fs"
import * as path from "path"
import * as cp from "child_process"


export interface ITopping {
    name: string,
    count: number
}

export interface ICreateLabel {
    orderNumber: number,
    numberOfItemsInOrder: number
    productName: string
    toppingList: ITopping[]
}

export const createLabel = ({ orderNumber, numberOfItemsInOrder, productName, toppingList }: ICreateLabel) => {
    const document = new PDFDocument({
        autoFirstPage : false
    });

    const date = new Date();

    const labelFilename = `./files/label_${orderNumber}__${date.getDay()}_${date.getMonth()}_${date.getFullYear()}_${date.getHours()}_${date.getMinutes()}_${date.getSeconds()}.pdf`
    // const labelFilename = "./files/label_1.pdf"

    document.pipe(fs.createWriteStream(labelFilename))

    document.addPage({
        size: [164, 164],
        layout : "landscape",
        margins : { top : 0 , bottom : 0 , left : 0 , right : 0 }
    })

    document.font("./fonts/ProximaNova-Bold.otf")
        .fontSize(12)
        .text(`#${orderNumber}`, 10, 1)
        .text(`[${numberOfItemsInOrder}]` , 60, 1)
        .text(`PIMS APP` , 100 , 1 )

    document.font('./fonts/ProximaNova-Bold.otf')
        .fontSize(10)
        .text(productName, 10, 25, { width : 150 })

    const ToppingCoordinate = {
        x: 30,
        y: 37
    }

    for (const top of toppingList) {
        document.font('./fonts/ProximaNova-Reg.otf')
            .fontSize(10)
            .text(`- ${top.name} `, ToppingCoordinate.x, ToppingCoordinate.y)
        if( top.count ){
            document.font('./fonts/ProximaNova-Reg.otf')
            .fontSize(10)
            .text(`x${top.count}`, ToppingCoordinate.x + 95, ToppingCoordinate.y)
        }

        ToppingCoordinate.y += 12
    }
    document.save().end()
    return path.join(__dirname.replace('src' , '') , labelFilename)
}

export const printLabel = ( labelFile : string ) => {
    const ex = cp.exec("start ./summatra/sumatra.exe -print-to-default " + labelFile , (err , out) => {
        console.log(err , out)
    })
}



