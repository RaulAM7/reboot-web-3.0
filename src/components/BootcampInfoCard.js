import Button from './Button'
import HiringButton from './HiringButton'
export default function BootcampInfoCard ({ isDigitalKit = false }) {
  return (
    <>
      {!isDigitalKit && (
        <div className="hidden lg:flex flex-col p-8 w-full lg:w-1/2 bg-primary">
          <div className="text-black text-3xl md:text-5xl font-extrabold">
            Te ayudamos a escoger el bootcamp que más te representa.
          </div>
          <div className="my-4 grow text-base md:text-xl font-normal">
            ¿Estás listo/a para dar un paso importante en tu carrera
            profesional? Descubre nuestros bootcamps y elige el que se adapte
            mejor a tus metas y aspiraciones. Desde desarrollo web hasta
            tecnologías móviles, te ofrecemos una oportunidad única para
            aprender las habilidades más demandadas del sector. ¡Explora
            nuestras ediciones y encuentra el bootcamp que te impulsará hacia el
            éxito!
          </div>
          <div className="mt-8 text-xl">
            <div>
              <Button black text="Escoge tu bootcamp" />
            </div>
          </div>
        </div>
      )}
      {isDigitalKit && (
        <div className="hidden lg:flex flex-col p-8 w-full lg:w-1/2 bg-primary">
          <div className="text-black text-3xl md:text-5xl font-extrabold">
            Te ayudamos a escoger el Kit que más se ajuste a tus necesidades.
          </div>
          <div className="my-4 grow text-base md:text-2xl font-normal">
            ¿Preparado/a para una transformación digital en tu negocio? Explora
            las posibilidades que te ofrece el Kit Digital. Con una selección de
            soluciones digitales diseñadas para adaptarse a tus necesidades y
            objetivos, estamos aquí para ayudarte a dar ese salto tecnológico
            que tu empresa necesita. Desde herramientas de marketing digital
            hasta soluciones avanzadas de gestión empresarial, el Kit Digital te
            brinda la oportunidad de adoptar tecnologías innovadoras y mejorar
            la eficiencia de tu negocio. ¡Descubre las opciones disponibles y
            elige el camino digital que catapultará tu empresa hacia el futuro!
          </div>
          <div className="mt-8 text-xl">
            <div>
             <HiringButton text='Solicitar Información' isDigitalKit={true} black={true}/>
            </div>
          </div>
        </div>
      )}
    </>
  )
}
