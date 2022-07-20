import { PapperIcon } from "components/Icons/PapperIcon";
import { FC } from "react";
import * as FileSaver from 'file-saver';
import * as XLSX from 'xlsx';

import './ExportButton.css'

interface ExportButtonProps{
    csvData : any[]
}

export const ExportButton : FC<ExportButtonProps> = ( { csvData } ) => {


    const exportToCSV = () => {

        const fileType = 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet;charset=UTF-8';
        const fileExtension = '.xlsx';
        const fileName = `export_${Date.now()}`

        const ws = XLSX.utils.json_to_sheet(csvData);
        const wb = { Sheets: { 'data': ws }, SheetNames: ['data'] };
        const excelBuffer = XLSX.write(wb, { bookType: 'xlsx', type: 'array' });
        const data = new Blob([excelBuffer], {type: fileType});
        FileSaver.saveAs(data, fileName + fileExtension);
    }

    return (



        <div className="export-button--container"  onClick = { exportToCSV }>

            <div className="icon">
                <PapperIcon/>
            </div>
            <div className="btn">
                <span>Экспорт</span> 
            </div>


        </div>


    )

}