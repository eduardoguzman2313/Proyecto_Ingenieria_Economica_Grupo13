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


/* Líneas de tiempo de JC4: se calculan con los datos que están en pantalla. */
function grafoJc4(c,d) {
  const E=(t,etiqueta,monto,tipo)=>({t,etiqueta,monto,tipo});
  const P=(unidad,...eventos)=>({unidad,eventos});
  const m=d.meses||0, j=d.tasa_nominal_anual||0;
  const R=(monto,tasa,periodos)=>monto*Math.pow(1+tasa,periodos);
  switch(c) {
    case 'jc5': return P('meses',E(0,'Capital a invertir',-d.monto_futuro/Math.pow(1+j/1200,m),'salida'),E(m,'Monto futuro',d.monto_futuro,'entrada'));
    case 'jc6': {const n=(d.anios||0)*6;return P('bimestres',E(0,'Capital inicial',-d.capital,'salida'),E(n,'Monto al finalizar',R(d.capital,j/600,n),'entrada'));}
    case 'jc7': {const n=j>0?Math.log(2)/Math.log1p(j/5200)/52:0;return P('años',E(0,'Capital C',0,'focal'),E(n,'Capital 2C',0,'focal'));}
    case 'jc8': return P('años',E(0,'Capital C',0,'focal'),E(d.anios,'Capital multiplicado',0,'focal'));
    case 'jc9': return P('meses',E(0,'Pagaré inicial',-d.capital,'salida'),E(m,'Monto al vencimiento',R(d.capital,j/1200,m),'entrada'));
    case 'jc10': {const n=j>0?Math.log(d.monto_futuro/d.capital)/Math.log1p(j/2400)/2:0;return P('meses',E(0,'Capital inicial',-d.capital,'salida'),E(n,'Valor para liquidar',d.monto_futuro,'entrada'));}
    case 'jc11': {const vp=d.pago_futuro/Math.pow(1+j/1200,m);return P('meses',E(0,'Anticipo',-d.anticipo,'pago'),E(0,'Precio contado',d.anticipo+vp,'focal'),E(m,'Pago diferido',-d.pago_futuro,'pago'));}
    case 'jc12':return P('meses',E(0,'Precio contado',-d.precio_contado,'salida'),E(m,'Pago aplazado',d.pago_futuro,'entrada'));
    case 'jc13': {const n=j>0?Math.log(d.monto_futuro/d.capital)/Math.log1p(j/36500):0;return P('días',E(0,'Valor inicial',-d.capital,'salida'),E(n,'Monto final',d.monto_futuro,'entrada'));}
    case 'jc14': {const q=j/2400;const vp=d.abono_1/Math.pow(1+q,d.mes_1*2)+d.abono_2/Math.pow(1+q,d.mes_2*2);const precio=vp/(1-d.anticipo_pct/100);return P('meses',E(0,'Valor contado',precio,'focal'),E(0,'Anticipo',-precio*d.anticipo_pct/100,'pago'),E(d.mes_1,'Primer abono',-d.abono_1,'pago'),E(d.mes_2,'Segundo abono',-d.abono_2,'pago'));}
    case 'jc15': {const saldo=d.precio_contado*(1-d.anticipo_pct/100);const n=j>0?Math.log(d.pago_futuro/saldo)/Math.log1p(j/5200):0;return P('semanas',E(0,'Valor contado',d.precio_contado,'focal'),E(0,'Anticipo',-d.precio_contado*d.anticipo_pct/100,'pago'),E(n,'Pago final',-d.pago_futuro,'pago'));}
  }
  return P('meses');
}

/* Unidad 2: diagramas de anualidades, gradientes y equivalencia nominal/efectiva. */
function grafoUnidad2(codigo,d) {
  const e=(t,etiqueta,monto,tipo)=>({t,etiqueta,monto,tipo});
  if (codigo==='te1') {
    const m=d.capitalizaciones||1, tasa=d.tasa_nominal/100;
    const monto=1000*Math.pow(1+tasa/m,m);
    return {unidad:'capitalizaciones',eventos:[e(0,'Capital de referencia',-1000,'salida'),e(m,'Monto equivalente',monto,'entrada')]};
  }
  const n=Math.max(0,Math.min(120,Math.floor(d.periodos||0)));
  const eventos=[e(0,'Valor presente',0,'focal')];
  for(let t=1;t<=n;t++) {
    if(n>24 && t>3 && t<=n-3 && t%Math.max(1,Math.floor(n/15))!==0)continue;
    if(codigo.startsWith('a')) {
      const anticipada=(codigo==='a3'||codigo==='a4');
      eventos.push(e(anticipada?t-1:t,`Renta ${t}`,-d.renta,'pago'));
    } else if(codigo==='g1') {
      eventos.push(e(t,`Pago ${t}`,-(d.primer_pago+(t-1)*d.incremento),'pago'));
    } else if(codigo==='g2') {
      eventos.push(e(t,`Pago ${t}`,-(d.primer_pago*Math.pow(1+d.crecimiento/100,t-1)),'pago'));
    }
  }
  eventos.push(e(n,'Fecha focal final',0,'focal'));
  return {unidad:codigo.startsWith('g')?'años':'períodos',eventos};
}

/*
 * Diagramas financieros visibles para los 23 ejercicios.
 * SVG nativo, sin bibliotecas externas. Fechas cronológicas y importes
 * derivados de la API tras pulsar Calcular.
 */
function dibujarLinea(caja, estructura) {
  caja.replaceChildren();
  caja.classList.add('diagrama-financiero');

  const datos = estructura && Array.isArray(estructura.eventos) ? estructura.eventos : [];
  const eventos = datos
    .filter(p => p && Number.isFinite(Number(p.t)) && Number.isFinite(Number(p.monto)))
    .map(p => ({ ...p, t: Number(p.t), monto: Number(p.monto) }))
    .sort((a, b) => a.t - b.t);

  const encabezado = nodo('div', null, 'diagrama-encabezado');
  const titulos = nodo('div');
  titulos.appendChild(nodo('span','REPRESENTACIÓN FINANCIERA','diagrama-etiqueta'));
  titulos.appendChild(nodo('h4','Diagrama de tiempo','diagrama-titulo'));
  encabezado.appendChild(titulos);
  encabezado.appendChild(nodo('span',`${eventos.length} movimientos`,'diagrama-conteo'));
  caja.appendChild(encabezado);

  if (!eventos.length) {
    caja.appendChild(nodo('p','Completa los datos válidos para visualizar la línea de tiempo.','diagrama-pista'));
    return;
  }

  const leyenda = nodo('div',null,'diagrama-leyenda');
  [['entrada','Entrada / ingreso'],['salida','Pago / salida'],['deuda','Deuda / obligación'],['focal','Fecha focal']].forEach(([clase,nombre]) => {
    const item = nodo('span',null,'diagrama-leyenda-item');
    const muestra = nodo('i',null,'diagrama-punto '+clase);
    muestra.setAttribute('aria-hidden','true');
    item.append(muestra,document.createTextNode(nombre));
    leyenda.appendChild(item);
  });
  caja.appendChild(leyenda);

  const grupos = [];
  eventos.forEach(ev => {
    let grupo = grupos[grupos.length-1];
    if (!grupo || Math.abs(grupo.t - ev.t) > 1e-8) {
      grupo={t:ev.t, eventos:[]};
      grupos.push(grupo);
    }
    grupo.eventos.push(ev);
  });

  const ns='http://www.w3.org/2000/svg';
  const S=(tipo,atributos={}) => {
    const el=document.createElementNS(ns,tipo);
    for(const [k,v] of Object.entries(atributos)) el.setAttribute(k,String(v));
    return el;
  };
  const line=(x1,y1,x2,y2,stroke,width=2,extra={}) => S('line',{x1,y1,x2,y2,stroke,'stroke-width':width,...extra});
  const txt=(x,y,mensaje,opciones={}) => {
    const el=S('text',{x,y,'font-family':'Segoe UI,Arial,sans-serif',...opciones});
    el.textContent=String(mensaje);
    return el;
  };

  const numeroTiempo=n => Number.isInteger(n)?String(n):cifra(n);
  const unidad=['días','meses','años','períodos','capitalizaciones','bimestres','semanas','quincenas'].includes(estructura.unidad) ? estructura.unidad : 'meses';
  const colores={entrada:'#087a4c',salida:'#bf8525',deuda:'#ae5342',focal:'#2878b4'};
  const tipoReal = tipo => tipo==='focal'?'focal':tipo==='deuda'?'deuda':(tipo==='pago'||tipo==='salida')?'salida':'entrada';
  const tituloImporte = ev => {
    if(ev.tipo==='focal') return 'Referencia temporal';
    if(Math.abs(ev.monto)<1e-9) return 'X por calcular';
    return moneda(Math.abs(ev.monto));
  };

  const maxMismoLado = Math.max(1,...grupos.map(grupo => {
    let arriba=0,abajo=0;
    grupo.eventos.forEach(ev => {
      if(tipoReal(ev.tipo)==='salida') abajo++; else arriba++;
    });
    return Math.max(arriba,abajo);
  }));
  const alto = Math.max(440, 305 + 74*maxMismoLado);
  const ejeY = Math.round(alto*0.53);
  const ancho = Math.max(940,grupos.length*205+105);
  const margen=115;
  const pos = i => grupos.length===1 ? ancho/2 : margen+i*(ancho-2*margen)/(grupos.length-1);

  const svg=S('svg',{viewBox:`0 0 ${ancho} ${alto}`,'aria-label':`Diagrama de tiempo financiero con ${eventos.length} movimientos, en ${unidad}`,'role':'img',xmlns:ns});
  const defs=S('defs');
  const arrow=S('marker',{id:`arrow-${caja.closest('article')?.id||'grafico'}`,viewBox:'0 0 10 10',refX:9,refY:5,markerWidth:7,markerHeight:7,orient:'auto-start-reverse'});
  arrow.appendChild(S('path',{d:'M 0 0 L 10 5 L 0 10 z',fill:'#6d9a7c'}));
  defs.appendChild(arrow);svg.appendChild(defs);
  svg.appendChild(S('rect',{x:0,y:0,width:ancho,height:alto,rx:12,fill:'#f8fcf9'}));
  // La escala espacial es esquemática; los tiempos exactos se indican en cada marca.
  svg.appendChild(line(58,ejeY,ancho-58,ejeY,'#7ca88d',4,{'stroke-linecap':'round','marker-end':`url(#arrow-${caja.closest('article')?.id||'grafico'})`}));
  svg.appendChild(txt(ancho-66,ejeY-15,'TIEMPO  →',{'text-anchor':'end','font-size':12,'font-weight':700,fill:'#5e8770'}));

  grupos.forEach((grupo,i) => {
    const x=pos(i);
    svg.appendChild(line(x,ejeY-12,x,ejeY+12,'#7ca88d',2));
    svg.appendChild(S('circle',{cx:x,cy:ejeY,r:7,fill:'#ffffff',stroke:'#6d9a7c','stroke-width':3}));
    svg.appendChild(txt(x,ejeY+30,`${numeroTiempo(grupo.t)} ${unidad}`,{'text-anchor':'middle','font-size':12,'font-weight':700,fill:'#356348'}));
    const indices={arriba:0,abajo:0};
    grupo.eventos.forEach(ev => {
      const tipo=tipoReal(ev.tipo);
      const arriba=tipo!=='salida';
      const k=arriba?indices.arriba++:indices.abajo++;
      const color=colores[tipo];
      const desplazamiento=70+70*k;
      const punta=arriba?ejeY-desplazamiento:ejeY+desplazamiento;
      const inicio=arriba?ejeY-12:ejeY+12;
      svg.appendChild(line(x,inicio,x,punta,color,3,{'stroke-linecap':'round'}));
      const arrowPoints=arriba ? `${x-6},${punta+10} ${x+6},${punta+10} ${x},${punta}` : `${x-6},${punta-10} ${x+6},${punta-10} ${x},${punta}`;
      svg.appendChild(S('polygon',{points:arrowPoints,fill:color}));
      const h=51,w=172;
      const y=arriba?punta-h-5:punta+7;
      const rectX=x-w/2;
      svg.appendChild(S('rect',{x:rectX,y,width:w,height:h,rx:8,fill:'#fff',stroke:color,'stroke-width':1.5}));
      svg.appendChild(S('rect',{x:rectX,y,width:5,height:h,rx:2,fill:color}));
      const nombre=(ev.etiqueta||'Movimiento').length>26 ? ev.etiqueta.slice(0,24)+'…' : ev.etiqueta;
      svg.appendChild(txt(x,y+20,nombre,{'text-anchor':'middle','font-size':12,'font-weight':600,fill:'#344f3e'}));
      svg.appendChild(txt(x,y+39,tituloImporte(ev),{'text-anchor':'middle','font-size':13,'font-weight':750,fill:color}));
      const pista=S('title');pista.textContent=`${ev.etiqueta}: ${tituloImporte(ev)} en ${numeroTiempo(ev.t)} ${unidad}`;svg.appendChild(pista);
    });
  });

  const marco=nodo('div',null,'diagrama-marco');
  marco.appendChild(svg);
  caja.appendChild(marco);
  caja.appendChild(nodo('p','Las distancias son esquemáticas (no están a escala). Los importes y fechas se actualizan al modificar los datos y calcular. En pantallas pequeñas, desliza el gráfico horizontalmente.','diagrama-pista'));

  // Alternativa textual accesible y útil para verificar cada movimiento.
  const detalle=document.createElement('details');detalle.className='diagrama-detalle';
  detalle.appendChild(nodo('summary','Ver movimientos del diagrama en tabla'));
  const tabla=document.createElement('table');
  const cab=document.createElement('thead');const encabezadoFila=document.createElement('tr');
  ['Momento','Movimiento','Importe'].forEach(v=>encabezadoFila.appendChild(nodo('th',v)));
  cab.appendChild(encabezadoFila);tabla.appendChild(cab);
  const cuerpo=document.createElement('tbody');
  eventos.forEach(ev=>{
    const tr=document.createElement('tr');
    [`${numeroTiempo(ev.t)} ${unidad}`,ev.etiqueta,tituloImporte(ev)].forEach(v=>tr.appendChild(nodo('td',v)));
    cuerpo.appendChild(tr);
  });tabla.appendChild(cuerpo);detalle.appendChild(tabla);caja.appendChild(detalle);
}

function pintarResultado(caja,data) {
  caja.replaceChildren();
  caja.appendChild(nodo('h4',data.titulo||'Resultado'));
  caja.appendChild(nodo('strong',data.resultado,'resultado-principal'));
  if(data.secundarios?.length){const row=nodo('div',null,'resultado-secundarios');data.secundarios.forEach(x=>row.appendChild(nodo('span',`${x.etiqueta}: ${x.valor}`)));caja.appendChild(row);}
  if(data.tabla?.length){const table=document.createElement('table');const thead=document.createElement('thead');const tr=document.createElement('tr');(data.tabla_encabezados || ['Operación','Fecha / tiempo','Valor']).forEach(x=>tr.appendChild(nodo('th',x)));thead.appendChild(tr);table.appendChild(thead);const tb=document.createElement('tbody');data.tabla.forEach(x=>{const r=document.createElement('tr');[x.concepto,x.dato,x.resultado].forEach(y=>r.appendChild(nodo('td',y)));tb.appendChild(r);});table.appendChild(tb);const wrapper=nodo('div',null,'resultado-tabla');wrapper.appendChild(table);caja.appendChild(wrapper);}
  caja.appendChild(nodo('h4','Procedimiento matemático'));const ol=nodo('ol',null,'resultado-pasos');(data.pasos||[]).forEach(x=>ol.appendChild(nodo('li',x)));caja.appendChild(ol);
  if(data.nota)caja.appendChild(nodo('p',data.nota,'resultado-nota'));
  caja.hidden=false;
}
function crearEjercicio(e, solucionOriginal) {
  const id=e.numero??e.codigo;
  const article=nodo('article',null,'ejercicio');article.id='ejercicio-'+id;
  const encabezado=nodo('div',null,'ejercicio-head');const nombres=nodo('div');nombres.appendChild(nodo('span',e.numero?'EJERCICIO '+e.numero:e.fuente?.split(' · ')[0]||'EJERCICIO','numero-ejercicio'));nombres.appendChild(nodo('h3',e.titulo));encabezado.appendChild(nombres);encabezado.appendChild(nodo('span',e.tipo,'tipo-ejercicio'));article.appendChild(encabezado);
  article.appendChild(nodo('p',e.enunciado,'enunciado'));
  if(e.advertencia)article.appendChild(nodo('p',e.advertencia,'alerta-fuente'));
  if(e.fuente)article.appendChild(nodo('p','Fuente: '+e.fuente,'fuente-ejercicio'));
  const plot=nodo('section',null,'grafico-ejercicio');plot.id='diagrama-'+id;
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
  const resultado=nodo('div',null,'resultado');resultado.hidden=true;resultado.setAttribute('aria-live','polite');article.appendChild(resultado);article.appendChild(plot);
  const valores=()=>{const d={};new FormData(form).forEach((v,k)=>{d[k]=Number(v)});return d;};
  const base=()=>e.numero?grafoAntiguo(e.numero,valores()):(e.api==='unidad2'?grafoUnidad2(e.codigo,valores()):e.api==='jc4'?grafoJc4(e.codigo,valores()):grafoNuevo(e.codigo,valores()));
  // Cada ejercicio muestra la solución completa del enunciado desde su primera carga.
  // Los resultados están calculados con el mismo motor FastAPI (archivo de datos estático).
  const avisoCambio=nodo('p','Los datos han cambiado. Pulsa «Calcular y ver procedimiento» para actualizar el resultado.','solucion-pendiente');
  avisoCambio.hidden=true;
  form.after(avisoCambio);
  const coincideOriginal=()=>solucionOriginal &&
    Object.keys(valores()).every(clave=>Number(solucionOriginal.datos?.[clave])===valores()[clave]);
  const mostrarSolucionOriginal=()=>{
    if(!coincideOriginal()) return false;
    pintarResultado(resultado,solucionOriginal.respuesta);
    resultado.classList.add('solucion-original');
    resultado.insertBefore(nodo('p','SOLUCIÓN COMPLETA · DATOS DEL ENUNCIADO','solucion-insignia'),resultado.firstChild);
    avisoCambio.hidden=true;
    return true;
  };
  dibujarLinea(plot,solucionOriginal?.respuesta?.grafico || base());
  if(solucionOriginal && !mostrarSolucionOriginal()) {
    avisoCambio.textContent='La solución inicial no coincide con los datos de este ejercicio. Utiliza «Calcular y ver procedimiento».';
    avisoCambio.hidden=false;
  }
  form.addEventListener('input',()=>{
    error.hidden=true;
    resultado.hidden=true;
    resultado.classList.remove('solucion-original');
    avisoCambio.hidden=!solucionOriginal;
    dibujarLinea(plot,base());
    if(solucionOriginal) mostrarSolucionOriginal();
  });
  form.addEventListener('submit',async(ev)=>{
    ev.preventDefault();if(!form.reportValidity())return;
    boton.disabled=true;boton.textContent='Calculando…';error.hidden=true;resultado.hidden=true;
    const data=valores();
    try{
      const endpoint=e.numero?`/api/ejercicios/${e.numero}`:(e.api==='unidad2'?`/api/unidad2/${e.codigo}`:e.api==='jc4'?`/api/jc4/${e.codigo}`:`/api/nuevos/${e.codigo}`);
      const response=await fetch(endpoint,{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify(data)});
      const json=await response.json();
      if(!response.ok){const detalle=typeof json.detail==='string'?json.detail:json.detail?.[0]?.msg||'Revisa los valores.';throw new Error(detalle);}
      pintarResultado(resultado,json);resultado.classList.remove('solucion-original');
      avisoCambio.hidden=true;dibujarLinea(plot,json.grafico||base());
    }catch(err){error.textContent='No se pudo calcular: '+err.message;error.hidden=false;}
    finally{boton.disabled=false;boton.textContent='Calcular y ver procedimiento';}
  });
  return article;
}
async function iniciar() {
  try{
    const resp=await fetch('/static/catalogo_nuevos.json');if(!resp.ok)throw new Error('No se pudo cargar el catálogo adicional.');
    const nuevos=await resp.json();
    const extraResp=await fetch('/static/catalogo_unidad2.json?v=parcial-4');
    if(!extraResp.ok) throw new Error('No se pudo cargar el catálogo de anualidades y gradientes.');
    const unidad2=await extraResp.json();
    const jc4Resp=await fetch('/static/catalogo_jc4.json?v=parcial-41-1');
    if(!jc4Resp.ok)throw new Error('No se pudo cargar el catálogo de interés compuesto JC4.');
    const jc4=await jc4Resp.json();
    const solucionesResp=await fetch('/static/soluciones_originales.json?v=parcial-41-1');
    if(!solucionesResp.ok) throw new Error('No se pudieron cargar los ejercicios resueltos.');
    const solucionesJson=await solucionesResp.json();
    const soluciones=solucionesJson.ejercicios || {};
    const todos=[...ejercicios,...nuevos,...unidad2,...jc4];
    for(const e of todos){
      const cont=document.getElementById(e.contenedor);
      if(cont)cont.appendChild(crearEjercicio(e,soluciones[String(e.numero??e.codigo)]));
    }
    if(window.matchMedia('(max-width: 820px)').matches && !location.hash){
      document.getElementById('nav-simple').open=false;
    }
    const abrirPorHash=()=>{
      const id=location.hash.slice(1);
      if(!id) return;
      let nav='nav-simple';
      if(['interes-compuesto','tasas-equivalentes-compuestas','ecuaciones-valor-equivalente'].includes(id) || /^ejercicio-(c|f|t|te1|jc)/.test(id)) nav='nav-compuesto';
      if(['anualidades','tipos-anualidades'].includes(id) || /^ejercicio-a[1-4]$/.test(id)) nav='nav-anualidades';
      if(['gradientes','tipos-gradientes'].includes(id) || /^ejercicio-g[12]$/.test(id)) nav='nav-gradientes';
      document.getElementById(nav)?.setAttribute('open','');
      requestAnimationFrame(()=>document.getElementById(id)?.scrollIntoView({block:'start'}));
    };
    abrirPorHash();
    window.addEventListener('hashchange',abrirPorHash);
  }catch(e){const main=document.querySelector('.contenido');if(main)main.prepend(nodo('p','Error al cargar ejercicios: '+e.message,'resultado-error'));}
}
iniciar();
