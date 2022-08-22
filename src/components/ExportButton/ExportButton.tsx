import { PapperIcon } from 'components/Icons/PapperIcon';
import { FC } from 'react';
import * as FileSaver from 'file-saver';
import * as XLSX from 'xlsx';

import './ExportButton.css';
import styled from '@emotion/styled';

interface ExportButtonProps {
  csvData: any[];
}

export const ExportButton: FC<ExportButtonProps> = ({ csvData }) => {
  const today = new Date();

  const exportToCSV = () => {
    const fileType =
      'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet;charset=UTF-8';
    const fileExtension = '.xlsx';
    const fileName = `Отчет_JustEat_${today.getDate()}.${
      today.getMonth() + 1
    }.${today.getFullYear()}`;

    const sendData = csvData.map((order: any) => ({
        "Номер заказа": order.data.id,
        "Клиент": order.user.username,
        "Дата заказа": `${order.data.created_at.getDate()}.${order.data.created_at.getMonth() + 1}.${order.data.created_at.getFullYear()} ${order.data.created_at.toLocaleTimeString()}`,
        "Сумма заказа ₽": order.totalPrice,
        "Позиции": order.data.items.map((prod: any) => `${prod.quantity} ${prod.title}`).join('; '),
        "Допольнительно": order.data.items.map((prod: any) => prod.toppings.join('; ')).join('; ')
    }))
    sendData.push({
        "Номер заказа": "",
        "Клиент": "",
        "Дата заказа": ``,
        "Сумма заказа ₽": "",
        "Позиции": "",
        "Допольнительно": "",
    })

    const totalPrice = csvData.reduce(
        (partialSumm: Number, a: any) => partialSumm + a.totalPrice,
        0
      );    

    sendData.push({
        "Номер заказа": "ИТОГО:",
        "Клиент": totalPrice,
        "Дата заказа": ``,
        "Сумма заказа ₽": "",
        "Позиции": "",
        "Допольнительно": "",
    })

    const ws = XLSX.utils.json_to_sheet(sendData);
    const wb = { Sheets: { data: ws }, SheetNames: ['data'] };
    const excelBuffer = XLSX.write(wb, { bookType: 'xlsx', type: 'array' });
    const data = new Blob([excelBuffer], { type: fileType });
    FileSaver.saveAs(data, fileName + fileExtension);
  };

  return <ExportBtn onClick={exportToCSV}>Скачать</ExportBtn>;
};

const ExportBtn = styled.button`
  width: 100px;
  height: 25px;
  text-align: center;
  background-color: #00d300;
  color: white;
  border-radius: 25px;
  position: absolute;
  left: 16px;
  top: 16px;
  border: 1px solid black;
  cursor: pointer;
`;
