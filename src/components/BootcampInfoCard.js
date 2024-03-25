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
            ¿Estás preparado/a para una transformación digital en tu negocio?
            Descubre las posibilidades que te ofrece el <b>Kit Digital</b>,
            un programa financiado por los fondos europeos <b>“Next Generation EU”</b> dentro del Plan de Recuperación,
            Transformación y Resiliencia. Esta iniciativa está diseñada para adaptarse a tus necesidades y objetivos,
            proporcionando una selección de soluciones digitales que te ayudarán a dar ese salto tecnológico que tu empresa necesita.
            El Kit Digital te brinda la oportunidad de adoptar tecnologías innovadoras, mejorando no solo la eficiencia operativa sino también la competitividad en el mercado.
            Descubre las opciones disponibles y elige cómo catapultar tu empresa hacia el futuro digital.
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
