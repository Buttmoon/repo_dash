import * as React from "react";
import { usePersistentStore } from "store";

function HomeSvgIcon(props: React.SVGProps<SVGSVGElement>) {
  const stores = usePersistentStore();
  // stores.KastilStore.setKastil('Администратор')
  // stores.KastilStore.setKastil('Вокруг света')
  // stores.KastilStore.setKastil('Башня Империя')
  // stores.KastilStore.setKastil('Авиапарк')
  // stores.KastilStore.setKastil('Центральный рынок')
  // stores.KastilStore.setKastil('Усачёвский рынок')
  // stores.KastilStore.setKastil('Европейский')
  // stores.KastilStore.setKastil('Парк Горького 1')
  // stores.KastilStore.setKastil('Парк Горького 2')
  // stores.KastilStore.setKastil('Патрики')

  console.log(stores.KastilStore.name)
  return (
    <svg
      width={257}
      height={44}
      style={{
        userSelect:"none",
      }}
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      {...props}
    >
      <path
        d="M0 16C0 7.163 7.163 0 16 0h241l-1.049 3.845a69.015 69.015 0 000 36.31L257 44H0V16z"
        fill="#4D9FEB"
      />
      <path
        d="M34.333 29.375h-1.666c-.884 0-1.732-.29-2.357-.805-.625-.516-.977-1.216-.977-1.945v-13.75c0-.73.352-1.429.977-1.944.625-.516 1.473-.806 2.357-.806h26.666c.884 0 1.732.29 2.357.806.626.515.977 1.215.977 1.944v13.75c0 .73-.352 1.429-.977 1.945-.625.515-1.473.805-2.357.805h-1.666"
        stroke="#fff"
        strokeWidth={2}
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <foreignObject x={92} y={12} width={138} height={41}>
          <span style={{
              color: "white",
              fontFamily: "Roboto-Regular",
              fontSize: "16px",
              fontWeight: "bold",
              fontStyle: "normal"
          }}>
            {stores.KastilStore.GetKostil()}
          </span>
          </foreignObject>
      <path
        d="M46 26.625l8.333 8.25H37.667L46 26.625z"
        stroke="#fff"
        strokeWidth={2}
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export default HomeSvgIcon;