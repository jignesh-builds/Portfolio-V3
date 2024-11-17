import React from 'react'
import AppHeader from '../components/AppHeader'
import AppFooter from '../components/AppFooter'
// import Header from '../components/Header'

function Layout({ children }) {
	return (
		<>
			{/* <Header /> */}
			<AppHeader />
			{children}
			{/* <slot /> */}
			<AppFooter />
		</>
	)
}

export default Layout