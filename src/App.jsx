import altyImg from './Altynchy.png'
import './App.css'
import beshImg from './Beshinchi.png'
import birImg from './Birinchi.png'
import ekiImg from './Ekinchi.png'
import ImageiIMG from './Imagei.png'
import lineIMG from './LINE.svg'
import logoIMG from './LogoHEADER.svg'
import MickroIMG from './Mickro.svg'
import photogIMG from './PHOTOS.svg'
import Playing from './PlayImg.png'
import section3Img from './Section3Img.png'
import tortImg from './Tortunchu.png'
import uchImg from './Uchunchu.png'
import VIDEOIMG from './VIDEO.svg'
import facebook from './facebook.svg'
import insta from './insta.svg'
import pinter from './pinterest.svg'
import twitter from './twiiter.svg'

function App() {
	return (
		<div>
			<header className='header'>
				<img style={{ padding: '10px 20px' }} src={logoIMG} alt='' />
				<div className='nav'>
					<ul>
						<li>Skills</li>
						<li>Portfolio</li>
						<li>Video</li>
						<li>Price</li>
						<li>Contacts</li>
					</ul>
				</div>
				<div className='LANGU'>
					<p class='lang'>
						<span class='langENG'>en</span> / ru
					</p>
				</div>
				<div className='textAlexa'>
					<h1>Alexa Rise</h1>
					<p>
						Save sincere emotions, romantic feelings and <br /> <br /> happy
						moments of life together with professional <br /> <br />
						photographer Alexa Rise
					</p>
					<button>Hire me</button>
				</div>
			</header>
			<main>
				<section className='section1'>
					<div>
						<img style={{ padding: '139px 370px' }} src={lineIMG} alt='' />
						<h1>Skills</h1>
					</div>
					<div className='cards'>
						<div className='card1'>
							<img src={photogIMG} alt='' />
							<h4>Digital photography</h4>
							<p>
								High-quality photos in the studio <br /> and on the nature
							</p>
						</div>
						<div className='card2'>
							<img src={VIDEOIMG} alt='' />
							<h4>Video shooting</h4>
							<p>
								Capture your moments so that <br />
								Retouch they always stay with you
							</p>
						</div>
						<div className='card3'>
							<img src={ImageiIMG} alt='' />
							<h4>Retouch</h4>
							<p>
								I strive to make photography <br /> surpass reality
							</p>
						</div>
						<div className='card4'>
							<img src={MickroIMG} alt='' />
							<h4>Audio</h4>
							<p>
								Professional sounds recording <br /> for video, advertising,
								portfolio
							</p>
						</div>
					</div>
				</section>
				<section className='section2'>
					<div>
						<img style={{ padding: '139px 370px' }} src={lineIMG} alt='' />
						<h1>Portfolio</h1>
					</div>
					<div className='buttons'>
						<button className='btn1'>Winter</button>
						<button className='btn2'>Spring</button>
						<button className='btn3'>Summer</button>
						<button className='btn4'>Autumn</button>
					</div>
					<div className='imglar'>
						<img src={birImg} alt='' />
						<img src={ekiImg} alt='' />
						<img src={uchImg} alt='' />
						<img src={tortImg} alt='' />
						<img src={beshImg} alt='' />
						<img src={altyImg} alt='' />
					</div>
				</section>
				<section className='section3'>
					<div>
						<img style={{ padding: '139px 370px' }} src={lineIMG} alt='' />
						<h1>Video</h1>
					</div>
					<div className='svadba'>
						<img src={section3Img} alt='' />
					</div>
					<div className='playing'>
						<img src={Playing} alt='' />
					</div>
				</section>
				<section className='section4'>
					<div>
						<img style={{ padding: '139px 370px' }} src={lineIMG} alt='' />
						<h1>Price</h1>
					</div>
					<div className='podpiski'>
						<div className='pod1'>
							<h3>Standart</h3>
							<h6>500 $</h6>
							<p>
								One location <br /> <br />
								120 photos in color <br /> <br />
								12 photos in retouch <br /> <br />
								Readiness 2-3 weeks <br /> <br />
								Make up, visage <br /> <br />
							</p>
							<button>Order shooting</button>
						</div>
						<div className='pod2'>
							<h3>Premium</h3>
							<h6>700 $</h6>
							<p>
								One or two locations <br /> <br />
								200 photos in color <br /> <br />
								20 photos in retouch <br /> <br />
								Readiness 1-2 weeks <br /> <br />
								Make up, visage <br /> <br />
							</p>
							<button>Order shooting</button>
						</div>
						<div className='pod3'>
							<h3>Gold</h3>
							<h6>1000 $</h6>
							<p>
								Three locations or more <br /> <br />
								300 photos in color <br /> <br />
								50 photos in retouch <br /> <br />
								Readiness 1 weeks <br /> <br />
								Make up, visage, hairstyle <br /> <br />
							</p>
							<button>Order shooting</button>
						</div>
					</div>
				</section>
				<section className='section5'>
					<div className='obshii'>
						<h1>Contact me</h1>
						<div className='contact'>
							<input type='email' placeholder='E-mail' required />
							<input type='tel' placeholder='Phone' required />
							<input type='text' placeholder='Message' required />
							<button>Send message</button>
						</div>
					</div>
				</section>
			</main>
			<footer className='footer'>
				<div className='spany'>
					<span>©</span>
					<span>2022</span>
					<span>github</span>
				</div>
				<div className='sotseti'>
					<img src={insta} alt='' />
					<img src={facebook} alt='' />
					<img src={twitter} alt='' />
					<img src={pinter} alt='' />
				</div>
			</footer>
		</div>
	)
}

export default App
