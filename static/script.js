/* Catálogo de los ocho ejercicios originales. Cada uno mantiene su fórmula propia en FastAPI. */
const ejercicios = [
  {
    numero: 1, contenedor: 'lista-interes', titulo: 'Tasa de interés anual', tipo: 'Calcular tasa',
    enunciado: '¿Cuál es la tasa de interés a la que estuvo invertido un capital de $110.000 durante 2 años y 5 meses si produjo $39.875 de interés?',
    original: '15 % anual',
    campos: [
      ['capital', 'Capital inicial ($)', 110000, 0.01, 'any'],
      ['interes', 'Interés generado ($)', 39875, 0, 'any'],
      ['anios', 'Años enteros', 2, 0, 1, 200],
      ['meses', 'Meses adicionales', 5, 0, 1, 11]
    ]
  },
  {
    numero: 2, contenedor: 'lista-interes', titulo: 'Tiempo de inversión', tipo: 'Calcular tiempo',
    enunciado: '¿Qué tiempo estuvo invertido un capital de $85.000 que produjo $35.700 de interés a una tasa simple anual del 21 %?',
    original: '2 años · 24 meses',
    campos: [
      ['capital', 'Capital ($)', 85000, 0.01, 'any'],
      ['interes', 'Interés generado ($)', 35700, 0, 'any'],
      ['tasa_anual', 'Tasa de interés anual (%)', 21, 0.000001, 'any']
    ]
  },
  {
    numero: 3, contenedor: 'lista-interes', titulo: 'Capital inicial o valor presente', tipo: 'Calcular capital',
    enunciado: 'Encontrar el valor presente, al 6 % de interés simple anual, de $1.500 con vencimiento en 9 meses.',
    original: '$1.435,41',
    campos: [
      ['monto_futuro', 'Monto futuro ($)', 1500, 0.01, 'any'],
      ['tasa_anual', 'Tasa simple anual (%)', 6, 0, 'any'],
      ['meses', 'Tiempo (meses)', 9, 0.000001, 'any']
    ]
  },
  {
    numero: 4, contenedor: 'lista-focal', titulo: 'Inversión para tres pagos futuros', tipo: 'Valor presente',
    enunciado: 'Invertir el 15 de febrero al 5,1 % simple anual para disponer de $7.000 el 9 de mayo, $15.500 el 20 de junio y $10.000 el 23 de diciembre. Usar año de 360 días.',
    original: '$31.726,96',
    campos: [
      ['tasa_anual', 'Tasa simple anual (%)', 5.1, 0, 'any'],
      ['base_dias', 'Días del año comercial', 360, 1, 1, 366],
      ['monto_1', 'Pago 1 · 9 de mayo ($)', 7000, 0, 'any'],
      ['dias_1', 'Días hasta el pago 1', 83, 0, 1, 30000],
      ['monto_2', 'Pago 2 · 20 de junio ($)', 15500, 0, 'any'],
      ['dias_2', 'Días hasta el pago 2', 125, 0, 1, 30000],
      ['monto_3', 'Pago 3 · 23 de diciembre ($)', 10000, 0, 'any'],
      ['dias_3', 'Días hasta el pago 3', 311, 0, 1, 30000]
    ]
  },
  {
    numero: 5, contenedor: 'lista-focal', titulo: 'Depósitos y retiro en fecha focal', tipo: 'Saldo focal',
    enunciado: 'Adriana deposita $15.000 el 15 de diciembre y $10.000 el 11 de marzo; retira $9.500 el 28 de enero. Valorar todo al 9 de mayo con i = 12,48 % simple anual.',
    original: '$16.125,90',
    campos: [
      ['tasa_anual', 'Tasa simple anual (%)', 12.48, 0, 'any'],
      ['base_dias', 'Días del año comercial', 360, 1, 1, 366],
      ['deposito_1', 'Depósito · 15 de diciembre ($)', 15000, 0, 'any'],
      ['dias_1', 'Días hasta fecha focal (depósito 1)', 145, 0, 1, 30000],
      ['deposito_2', 'Depósito · 11 de marzo ($)', 10000, 0, 'any'],
      ['dias_2', 'Días hasta fecha focal (depósito 2)', 59, 0, 1, 30000],
      ['retiro', 'Retiro · 28 de enero ($)', 9500, 0, 'any'],
      ['dias_retiro', 'Días hasta fecha focal (retiro)', 101, 0, 1, 30000]
    ]
  },
  {
    numero: 6, contenedor: 'lista-focal', titulo: 'Sustitución de deudas', tipo: 'Calcular pago X',
    enunciado: 'Deuda de $1.000 con vencimiento en 6 meses, originada a 1,5 años al 4 %; otra de $2.500 vence en 9 meses sin intereses. Se pagan $2.000 hoy y X al año. Tasa de equivalencia: 5 %; fecha focal: 12 meses.',
    original: '$1.517,75',
    campos: [
      ['prestamo_1', 'Primera deuda, principal ($)', 1000, 0, 'any'],
      ['tasa_prestamo', 'Interés anual de primera deuda (%)', 4, 0, 'any'],
      ['plazo_contrato_anios', 'Plazo contractual (años)', 1.5, 0, 'any'],
      ['deuda_2', 'Segunda deuda ($)', 2500, 0, 'any'],
      ['tasa_equivalencia', 'Tasa simple de equivalencia (%)', 5, 0, 'any'],
      ['pago_hoy', 'Pago inmediato ($)', 2000, 0, 'any'],
      ['vencimiento_1_meses', 'Vence deuda 1 (meses desde hoy)', 6, 0, 'any'],
      ['vencimiento_2_meses', 'Vence deuda 2 (meses desde hoy)', 9, 0, 'any'],
      ['focal_meses', 'Fecha focal (meses desde hoy)', 12, 0.000001, 'any']
    ]
  },
  {
    numero: 7, contenedor: 'lista-descuento', titulo: 'Descuento por anticipado', tipo: 'Descuento comercial',
    enunciado: 'Un préstamo nominal de $30.000 por 8 meses se descuenta al 35 % anual por anticipado. Calcular (a) descuento y (b) capital líquido recibido.',
    original: '$23.000,00 de capital líquido · $7.000,00 de descuento',
    campos: [
      ['nominal', 'Valor nominal ($)', 30000, 0.01, 'any'],
      ['tasa_descuento', 'Tasa de descuento anual (%)', 35, 0, 'any'],
      ['meses', 'Plazo (meses)', 8, 0.000001, 'any']
    ]
  },
  {
    numero: 8, contenedor: 'lista-equivalente', titulo: 'Tasa de interés real equivalente', tipo: 'Tasa real',
    enunciado: 'Para el préstamo nominal de $30.000 con descuento anticipado de $7.000 y capital líquido de $23.000, determinar la tasa simple anual equivalente durante 8 meses.',
    original: '45,6522 % anual',
    campos: [
      ['nominal', 'Valor nominal ($)', 30000, 0.01, 'any'],
      ['recibido', 'Capital líquido recibido ($)', 23000, 0.01, 'any'],
      ['meses', 'Plazo (meses)', 8, 0.000001, 'any'],
      ['tasa_descuento', 'Tasa de descuento anual para comprobar (%)', 35, 0, 'any']
    ]
  }
];

/* La navegación separa interés simple (8) de interés compuesto (15). */
const moneda = n => new Intl.NumberFormat('es-EC',{style:'currency',currency:'USD',minimumFractionDigits:2,maximumFractionDigits:2}).format(n);
const cifra = n => new Intl.NumberFormat('es-EC',{maximumFractionDigits:3}).format(n);
function nodo(tag, contenido, clase) {
  const el = document.createElement(tag);
  if (clase) el.className = clase;
  if (contenido !== undefined && contenido !== null) el.textContent = contenido;
  return el;
}
function grafoAntiguo(num,d) {
  const ev = (t, etiqueta, monto, tipo) => ({t,etiqueta,monto,tipo});
  switch (num) {
    case 1: {const t=d.anios*12+d.meses;return {unidad:'meses',eventos:[ev(0,'Capital inicial',-d.capital,'salida'),ev(t,'Capital + interés',d.capital+d.interes,'entrada')]};}
    case 2: {const t=d.tasa_anual?d.interes/(d.capital*d.tasa_anual/100)*12:0;return {unidad:'meses',eventos:[ev(0,'Capital invertido',-d.capital,'salida'),ev(t,'Capital + interés',d.capital+d.interes,'entrada')]};}
    case 3: {const c=d.monto_futuro/(1+d.tasa_anual/100*d.meses/12);return {unidad:'meses',eventos:[ev(0,'Valor presente',-c,'salida'),ev(d.meses,'Valor futuro',d.monto_futuro,'entrada')]};}
    case 4: return {unidad:'días',eventos:[ev(0,'Inversión inicial',0,'focal'),ev(d.dias_1,'Pago 1',d.monto_1,'entrada'),ev(d.dias_2,'Pago 2',d.monto_2,'entrada'),ev(d.dias_3,'Pago 3',d.monto_3,'entrada')]};
    case 5: return {unidad:'días',eventos:[ev(-d.dias_1,'Depósito 1',d.deposito_1,'entrada'),ev(-d.dias_retiro,'Retiro',-d.retiro,'pago'),ev(-d.dias_2,'Depósito 2',d.deposito_2,'entrada'),ev(0,'Fecha focal',0,'focal')]};
    case 6: return {unidad:'meses',eventos:[ev(0,'Pago hoy',-d.pago_hoy,'pago'),ev(d.vencimiento_1_meses,'Deuda 1',d.prestamo_1,'deuda'),ev(d.vencimiento_2_meses,'Deuda 2',d.deuda_2,'deuda'),ev(d.focal_meses,'Pago X',0,'focal')]};
    case 7: {const liquido=d.nominal*(1-d.tasa_descuento/100*d.meses/12);return {unidad:'meses',eventos:[ev(0,'Capital líquido',liquido,'entrada'),ev(d.meses,'Nominal',-d.nominal,'pago')]};}
    case 8: return {unidad:'meses',eventos:[ev(0,'Recibido',d.recibido,'entrada'),ev(d.meses,'Nominal',-d.nominal,'pago')]};
    default:return {unidad:'meses',eventos:[]};
  }
}
function grafoNuevo(id,d) {
  const e=(t,etiqueta,monto,tipo)=>({t,etiqueta,monto,tipo});
  const sec = (...ev)=>({unidad:'meses',eventos:ev});
  switch(id) {
    case 'c1':case 't3':return sec(e(0,'Inversión',-(d.capital||0),'salida'),e(d.meses,'Valor futuro',0,'focal'));
    case 'c2':case 't4':return sec(e(0,'Valor presente',0,'focal'),e(d.meses,'Valor futuro',d.monto_futuro,'entrada'));
    case 'c3':return sec(e(0,'Deuda hoy',d.deuda_hoy,'deuda'),e(0,'Pago hoy',-d.pago_hoy,'pago'),e(d.mes_deuda_2,'Deuda 2',d.deuda_futura,'deuda'),e(d.mes_focal,'Pago X',0,'focal'));
    case 'f1':case 'f2':return sec(e(0,'Préstamo',d.deuda,'entrada'),e(d.mes_pago_1,'Pago 1',-d.pago_1,'pago'),e(d.mes_pago_2,'Pago 2',-d.pago_2,'pago'),e(d.mes_focal,'Fecha focal',0,'focal'),e(d.mes_final,'Pago X',0,'pago'));
    case 'f3':return {unidad:'días',eventos:[e(-d.dias_antes,'Deuda 1',d.deuda_1,'deuda'),e(0,'Pago focal X',0,'focal'),e(d.dias_despues,'Deuda 2',d.deuda_2,'deuda')]};
    case 't1':return sec(e(0,'Depósito inicial',d.deposito_inicial,'entrada'),e(d.mes_retiro_1,'Retiro 1',0,'pago'),e(d.mes_retiro_2,'Retiro 2',0,'pago'),e(d.mes_deposito_2,'Depósito 2',d.deposito_2,'entrada'),e(d.mes_final,'Saldo final',-d.saldo_final,'pago'));
    case 't2':return sec(e(0,'Abono 1',0,'pago'),e(d.mes_deuda_1,'Deuda 1',d.deuda_cada,'deuda'),e(d.plazo_abonos_meses,'Abono 2',0,'pago'),e(d.mes_deuda_2,'Deuda 2',d.deuda_cada,'deuda'),e(2*d.plazo_abonos_meses,'Abono 3',0,'pago'),e(3*d.plazo_abonos_meses,'Abono 4',0,'pago'));
    case 't5':return sec(e(0,'Deuda inicial',d.deuda_hoy,'deuda'),e(0,'Pago hoy',-d.pago_hoy,'pago'),e(d.mes_deuda_futura,'Otra deuda',d.deuda_futura,'deuda'),e(d.mes_focal,'Pago X',0,'focal'));
    case 't6':return sec(e(0,'Disponible hoy',d.hoy,'entrada'),e(d.meses,'Dinero futuro',d.futuro,'entrada'));
    case 't7':return sec(e(0,'Oferta A',d.oferta_a,'entrada'),e(d.meses,'Oferta B',d.oferta_b,'entrada'));
    case 't8':return sec(e(0,'Capital invertido',-d.capital_inicial,'salida'),e(d.meses,'Monto final',d.monto_final,'entrada'));
    case 't9':return sec(e(d.mes_1,'Pago 1',-d.pago_1,'pago'),e(d.mes_2,'Pago 2',-d.pago_2,'pago'),e(d.mes_focal,'Pago 3',-d.pago_3,'pago'),e(d.mes_focal,'Fecha focal',0,'focal'));
  }
  return sec();
}

/* Gráfico SVG en cada ejercicio. Se actualiza según los valores de la calculadora. */
function dibujarLinea(caja, estructura) {
  caja.replaceChildren();
  const eventos = (estructura.eventos||[]).filter(p=>Number.isFinite(p.t) && Number.isFinite(p.monto));
  if (!eventos.length) return;
  const title=nodo('strong','Línea de tiempo interactiva','grafico-titulo');
  caja.appendChild(title);
  caja.appendChild(nodo('p','Entradas (verde), pagos o retiros (dorado) y fechas focales (azul).','grafico-leyenda'));
  const cont=document.createElement('div');cont.className='grafico-scroll';
  const ns='http://www.w3.org/2000/svg', SVG=(tag,attrs={})=>{const el=document.createElementNS(ns,tag); for(const [k,v] of Object.entries(attrs))el.setAttribute(k,String(v));return el;};
  const svg=SVG('svg',{viewBox:'0 0 1000 248',role:'img','aria-label':'Gráfico de línea de tiempo de flujos financieros'});
  const limites=eventos.map(e=>e.t); const min=Math.min(...limites),max=Math.max(...limites);
  const span=(max-min)||1; const x=t=>85+(t-min)/span*830;
  const baseY=127;
  svg.appendChild(SVG('line',{x1:58,y1:baseY,x2:945,y2:baseY,stroke:'#bad5c3','stroke-width':3,'stroke-linecap':'round'}));
  const agrupados={};
  eventos.forEach((e,i)=>{const clave=String(e.t); if(!agrupados[clave])agrupados[clave]=[];agrupados[clave].push(i);});
  eventos.forEach((e,i)=>{
    const same=agrupados[String(e.t)];const k=same.indexOf(i);
    const dir=(e.tipo==='pago'||e.tipo==='salida')?1:-1;
    const isFocus=e.tipo==='focal';
    const xx=x(e.t)+(same.length>1?(k-(same.length-1)/2)*35:0);
    const color=isFocus?'#5287af':(dir===1?'#b88629':'#0e7c4a');
    const y2=baseY+dir*(isFocus?38:53)-(k%2===1 ? 10:0);
    svg.appendChild(SVG('line',{x1:xx,y1:baseY,x2:xx,y2:y2,stroke:color,'stroke-width':2.4,'stroke-linecap':'round'}));
    svg.appendChild(SVG('circle',{cx:xx,cy:baseY,r:5.3,fill:'#fff',stroke:color,'stroke-width':2.6}));
    const glyph=SVG('polygon',{points:dir===1?`${xx-4},${y2-5} ${xx+4},${y2-5} ${xx},${y2+2}`:`${xx-4},${y2+5} ${xx+4},${y2+5} ${xx},${y2-2}`,fill:color});svg.appendChild(glyph);
    const texts=[e.etiqueta, e.monto===0?'Referencia / X':moneda(Math.abs(e.monto)),`${cifra(e.t)} ${estructura.unidad||'meses'}`];
    const tx=Math.min(948,Math.max(52,xx));
    const text=SVG('text',{'text-anchor':'middle',x:tx,y:dir===-1?Math.max(19,y2-24):Math.min(214,y2+20),fill:'#395846','font-family':'Segoe UI,Arial,sans-serif','font-size':'11.2'});
    texts.forEach((s,j)=>{const ts=SVG('tspan',{x:tx,dy:j===0?0:14,'font-weight':j===0?650:400});ts.textContent=s;text.appendChild(ts);});
    svg.appendChild(text);
    const tooltip=SVG('title');tooltip.textContent=`${e.etiqueta}: ${e.monto===0?'X / referencia':moneda(e.monto)} en ${cifra(e.t)} ${estructura.unidad||'meses'}`;text.appendChild(tooltip);
  });
  cont.appendChild(svg);caja.appendChild(cont);
}

function pintarResultado(caja,data) {
  caja.replaceChildren();
  caja.appendChild(nodo('h4',data.titulo||'Resultado'));
  caja.appendChild(nodo('strong',data.resultado,'resultado-principal'));
  if(data.secundarios?.length){const row=nodo('div',null,'resultado-secundarios');data.secundarios.forEach(x=>row.appendChild(nodo('span',`${x.etiqueta}: ${x.valor}`)));caja.appendChild(row);}
  if(data.tabla?.length){const table=document.createElement('table');const thead=document.createElement('thead');const tr=document.createElement('tr');['Operación','Fecha / tiempo','Valor'].forEach(x=>tr.appendChild(nodo('th',x)));thead.appendChild(tr);table.appendChild(thead);const tb=document.createElement('tbody');data.tabla.forEach(x=>{const r=document.createElement('tr');[x.concepto,x.dato,x.resultado].forEach(y=>r.appendChild(nodo('td',y)));tb.appendChild(r);});table.appendChild(tb);const wrapper=nodo('div',null,'resultado-tabla');wrapper.appendChild(table);caja.appendChild(wrapper);}
  caja.appendChild(nodo('h4','Procedimiento matemático'));const ol=nodo('ol',null,'resultado-pasos');(data.pasos||[]).forEach(x=>ol.appendChild(nodo('li',x)));caja.appendChild(ol);
  if(data.nota)caja.appendChild(nodo('p',data.nota,'resultado-nota'));
  caja.hidden=false;
}
function crearEjercicio(e) {
  const id=e.numero??e.codigo;
  const article=nodo('article',null,'ejercicio');article.id='ejercicio-'+id;
  const encabezado=nodo('div',null,'ejercicio-head');const nombres=nodo('div');nombres.appendChild(nodo('span',e.numero?'EJERCICIO '+e.numero:e.fuente?.split(' · ')[0]||'EJERCICIO','numero-ejercicio'));nombres.appendChild(nodo('h3',e.titulo));encabezado.appendChild(nombres);encabezado.appendChild(nodo('span',e.tipo,'tipo-ejercicio'));article.appendChild(encabezado);
  article.appendChild(nodo('p',e.enunciado,'enunciado'));
  if(e.advertencia)article.appendChild(nodo('p',e.advertencia,'alerta-fuente'));
  if(e.fuente)article.appendChild(nodo('p','Fuente: '+e.fuente,'fuente-ejercicio'));
  const plot=nodo('div',null,'grafico-ejercicio');article.appendChild(plot);
  article.appendChild(nodo('p','DATOS EDITABLES','etiqueta-datos'));
  const form=nodo('form');form.id='form-'+id;
  const campos=nodo('div',null,'campos');
  e.campos.forEach(([clave,titulo,valor,minimo,paso,maximo])=>{
    const campo=nodo('div',null,'campo');const key='e'+id+'-'+clave;const label=nodo('label',titulo);label.htmlFor=key;
    const input=document.createElement('input');input.id=key;input.type='number';input.name=clave;input.value=valor;input.step=String(paso);input.min=String(minimo);if(maximo!==undefined)input.max=String(maximo);input.required=true;
    campo.append(label,input);campos.appendChild(campo);
  });form.appendChild(campos);
  const acciones=nodo('div',null,'acciones');const boton=nodo('button','Calcular y ver procedimiento','btn-calcular');boton.type='submit';acciones.appendChild(boton);acciones.appendChild(nodo('span','Resultado de referencia: '+e.original,'resultado-original'));form.appendChild(acciones);article.appendChild(form);
  const error=nodo('p',null,'resultado-error');error.hidden=true;error.setAttribute('role','alert');article.appendChild(error);
  const resultado=nodo('div',null,'resultado');resultado.hidden=true;resultado.setAttribute('aria-live','polite');article.appendChild(resultado);
  const valores=()=>{const d={};new FormData(form).forEach((v,k)=>{d[k]=Number(v)});return d;};
  const base=()=>e.numero?grafoAntiguo(e.numero,valores()):grafoNuevo(e.codigo,valores());
  dibujarLinea(plot,base());
  form.addEventListener('input',()=>{resultado.hidden=true;error.hidden=true;dibujarLinea(plot,base());});
  form.addEventListener('submit',async(ev)=>{
    ev.preventDefault();if(!form.reportValidity())return;
    boton.disabled=true;boton.textContent='Calculando…';error.hidden=true;resultado.hidden=true;
    const data=valores();
    try{
      const endpoint=e.numero?`/api/ejercicios/${e.numero}`:`/api/nuevos/${e.codigo}`;
      const response=await fetch(endpoint,{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify(data)});
      const json=await response.json();
      if(!response.ok){const detalle=typeof json.detail==='string'?json.detail:json.detail?.[0]?.msg||'Revisa los valores.';throw new Error(detalle);}
      pintarResultado(resultado,json);dibujarLinea(plot,json.grafico||base());
    }catch(err){error.textContent='No se pudo calcular: '+err.message;error.hidden=false;}
    finally{boton.disabled=false;boton.textContent='Calcular y ver procedimiento';}
  });
  return article;
}
async function iniciar() {
  try{
    const resp=await fetch('/static/catalogo_nuevos.json');if(!resp.ok)throw new Error('No se pudo cargar el catálogo adicional.');
    const nuevos=await resp.json();
    const todos=[...ejercicios,...nuevos];
    for(const e of todos){const cont=document.getElementById(e.contenedor);if(cont)cont.appendChild(crearEjercicio(e));}
    if(window.matchMedia('(max-width: 820px)').matches && !location.hash){
      document.getElementById('nav-simple').open=false;
    }
    if(location.hash?.startsWith('#ejercicio-')){
      const id=location.hash.slice(1);if(id.startsWith('ejercicio-c')||id.startsWith('ejercicio-f')||id.startsWith('ejercicio-t'))document.getElementById('nav-compuesto').open=true;
      requestAnimationFrame(()=>document.getElementById(id)?.scrollIntoView());
    }
  }catch(e){const main=document.querySelector('.contenido');if(main)main.prepend(nodo('p','Error al cargar ejercicios: '+e.message,'resultado-error'));}
}
iniciar();
