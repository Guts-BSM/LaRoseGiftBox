import React from 'react';
import { createRoot } from 'react-dom/client';
import App from './App.jsx';
import './styles.css';

class AppErrorBoundary extends React.Component {
  constructor(props) { super(props); this.state = { error: null }; }
  static getDerivedStateFromError(error) { return { error }; }
  componentDidCatch(error) { console.error('La Rose storefront failed to render:', error); }
  render() {
    if (this.state.error) return <main style={{minHeight:'100vh',display:'grid',placeItems:'center',padding:24,background:'#fff8f7',color:'#49333a',fontFamily:'sans-serif'}}><section style={{maxWidth:560,textAlign:'center'}}><h1 style={{fontFamily:'Georgia,serif'}}>La Rose Giftbox</h1><p>We’re sorry — this page could not load correctly.</p><p style={{fontSize:13,color:'#907b80'}}>Please refresh the page. If the problem continues, contact us on WhatsApp.</p><a style={{display:'inline-block',padding:'12px 20px',background:'#b94e70',color:'#fff',textDecoration:'none'}} href="https://wa.me/213556598945">Contact La Rose</a></section></main>;
    return this.props.children;
  }
}

createRoot(document.getElementById('root')).render(
  <React.StrictMode><AppErrorBoundary><App /></AppErrorBoundary></React.StrictMode>
);