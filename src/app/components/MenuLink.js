"use client"

import React from 'react'
import Link from 'next/link'
import { usePathname } from 'next/navigation'

function MenuLink({ href, children }) {

   const currentPath = usePathname();
   const currentRoute = (currentPath === href) ? "bg-purple-900 text-white m-0 p-4" : "";

  return (
    <>
        <Link href={href} className={` p-4 ${currentRoute}`}>
        {children}
        </Link>
    </>
  )
}

export default MenuLink

// El comando para generar un componente es: rfce
// Es necesario que el compoenente tenga una etiqueta raíz, Si quieres usar una etiqueta vacia puedes generar un fragmento: <></>
// Si quieres importar una clase puedes hacer crtl + espacio para que importe automaticamente
// Todos los componentes deben crearse con la primera letra en mayuscula