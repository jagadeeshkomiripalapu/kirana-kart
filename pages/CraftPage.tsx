import React, { useState, useMemo } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAppContext } from '../AppContext';
// Added ShoppingCart to the imports from lucide-react to fix 'Cannot find name ShoppingCart' errors.
import { Trash2, MapPin, CheckCircle, CreditCard, Truck, Info, Map as MapIcon, ShoppingCart } from 'lucide-react';

const KAIKALURU_CENTER = { lat: 16.55097443124844, lng: 81.21059390736299 };

// Polygon coordinates provided by user
const KAIKALURU_POLYGON = [
  [81.22865433659472, 16.536805489373616], [81.23459942597486, 16.54371044802829], [81.24077923554518, 16.548482486128474],
  [81.23871929902174, 16.551608929819334], [81.23648770112135, 16.55605168363586], [81.23459942597486, 16.561810656531836],
  [81.23253948945143, 16.562962430456153], [81.23030789155104, 16.56411419749453], [81.22807629365064, 16.56493688402011],
  [81.22635967988111, 16.56493688402011], [81.22515805024244, 16.56493688402011], [81.22378475922682, 16.56493688402011],
  [81.22241146821119, 16.56493688402011], [81.22166695872424, 16.564775113952862], [81.22127595356412, 16.564633472379693],
  [81.22076096943326, 16.564551203755666], [81.2202459853024, 16.564468935096496], [81.21973100117154, 16.56430439767275],
  [81.21930184772916, 16.564222128908177], [81.21870103290982, 16.563893053498546], [81.21827187946744, 16.563810784558303],
  [81.21801438740201, 16.563810784558303], [81.21758523395962, 16.56331717017904], [81.21724191120572, 16.56323490099285],
  [81.21681275776334, 16.56298809322353], [81.2165552656979, 16.56298809322353], [81.21629777363248, 16.562905823896813],
  [81.21595445087857, 16.56274128513801], [81.21578278950162, 16.562494476736294], [81.21518197468228, 16.562494476736294],
  [81.21483865192837, 16.562494476736294], [81.21423783710904, 16.562494476736294], [81.21372285297818, 16.562494476736294],
  [81.21320786884732, 16.562494476736294], [81.21286454609341, 16.56232993762617], [81.21286454609341, 16.562000858984334],
  [81.21234956196255, 16.561754049634086], [81.21174874714322, 16.561507239967664], [81.21111253263814, 16.5613427000144],
  [81.21080460956998, 16.56101361968633], [81.21046128681607, 16.560766809071424], [81.21020379475064, 16.56035545734401],
  [81.20994630268521, 16.559861834111913], [81.20943131855435, 16.559532751254658], [81.20883050373502, 16.559532751254658],
  [81.20805802753873, 16.559285938742875], [81.20745721271939, 16.55920366783537], [81.20711388996548, 16.55887458385409],
  [81.20659890583462, 16.55887458385409], [81.20608392170377, 16.5587100416527], [81.20436730793423, 16.55969729275353],
  [81.20316567829556, 16.560849079311517], [81.20213571003384, 16.56191858923604], [81.2008482497067, 16.563646246572414],
  [81.19981828144498, 16.564386666402196], [81.1982733290524, 16.56496254652446], [81.19732919147916, 16.56512708338602],
  [81.19595590046353, 16.565538424925048], [81.19484010151334, 16.565538424925048], [81.194239286694, 16.56529162010704],
  [81.19398179462857, 16.565044814972797], [81.19320931843228, 16.564468935096496], [81.1927801649899, 16.56430439767275],
  [81.19217935017056, 16.56397532240366], [81.19183602741666, 16.563646246572414], [81.19123521259732, 16.563152631771548],
  [81.19063439777798, 16.562823554534983], [81.19046273640103, 16.562494476736294], [81.19003358295865, 16.562000858984334],
  [81.18994775227017, 16.56183631945263], [81.18969026020474, 16.56142497000859], [81.18951859882779, 16.561178159920633],
  [81.18960442951627, 16.56068453879619], [81.18943276813931, 16.560437727759748], [81.18951859882779, 16.55994410473841],
  [81.18951859882779, 16.55977956345029], [81.18949020017357, 16.559386499159256], [81.18949020017357, 16.55889287344494],
  [81.18957603086204, 16.558481517717077], [81.18957603086204, 16.55790561822286], [81.18957603086204, 16.557494260387585],
  [81.18957603086204, 16.55716517348717], [81.18957603086204, 16.556589270059256], [81.18957603086204, 16.556177909414295],
  [81.18957603086204, 16.555848820266153], [81.18957603086204, 16.55543745804081], [81.189747692239, 16.554943822211516],
  [81.18957603086204, 16.55428563913919], [81.18957603086204, 16.553792000360083], [81.18957603086204, 16.55280471900947],
  [81.18957603086204, 16.552228802553213], [81.18957603086204, 16.551899706662883], [81.18957603086204, 16.551652884376466],
  [81.18957603086204, 16.551241513196885], [81.18957603086204, 16.550830141139542], [81.18966186155052, 16.55033649351211],
  [81.18983352292747, 16.549925119523767], [81.18983352292747, 16.54959601970114], [81.18975985600642, 16.549241314683623],
  [81.18975964909849, 16.54911786866272], [81.18975964909849, 16.548994455778377], [81.18971673375425, 16.54887104281505],
  [81.18971673375425, 16.548747629772738], [81.18971673375425, 16.54862421665144], [81.18971673375425, 16.548459665700147],
  [81.18980256444273, 16.54837739017187], [81.18975964909849, 16.54833625239456], [81.18975964909849, 16.548171701197536],
  [81.18975964909849, 16.548048287707637], [81.18975964909849, 16.5487883736264886], [81.18975964909849, 16.547760322590683],
  [81.1898883951312, 16.5476369088375], [81.1898883951312, 16.547554632958153], [81.18993131047544, 16.547390081094168],
  [81.19006005650816, 16.547307805109533], [81.1901029718524, 16.547307805109533], [81.19014588719664, 16.547102114994335],
  [81.19031754857359, 16.546978700819906], [81.19036046391783, 16.546855286566498], [81.19070378667173, 16.546649595968642],
  [81.19061795598326, 16.546649595968642], [81.19078961736021, 16.546402766961638], [81.19087544804869, 16.546443905151406],
  [81.19096127873716, 16.546320490555768], [81.19087544804869, 16.545991384581274], [81.19087544804869, 16.545950246294957],
  [81.19087544804869, 16.545826831383405], [81.19087544804869, 16.545621139688652], [81.19087544804869, 16.545456586174904],
  [81.19087544804869, 16.54529203252075], [81.19087544804869, 16.54520975564103], [81.19087544804869, 16.545127478726194],
  [81.19091836339292, 16.545127478726194], [81.19091836339292, 16.545045201776286], [81.19091836339292, 16.54496292479125],
  [81.19091836339292, 16.544798370715917], [81.19096127873716, 16.544592677924317], [81.19096127873716, 16.54442812353309],
  [81.19103219532349, 16.5442934580498], [81.19103219532349, 16.544170042078093], [81.19120385670044, 16.5441289034033],
  [81.19120385670044, 16.543964348616417], [81.19133260273315, 16.543882071170326], [81.19150426411011, 16.543635238621484],
  [81.19159009479858, 16.543470683413435], [81.19180467151978, 16.543347266915283], [81.19180467151978, 16.54312865058907],
  [81.19189050220825, 16.54292295601687], [81.19201924824097, 16.542758400201183], [81.19214799427368, 16.54255270523416],
  [81.19214799427368, 16.542429288148675], [81.1922767403064, 16.54226473191186], [81.19231965565064, 16.54226473191186],
  [81.19252681732178, 16.54217086546308], [81.19277156136569, 16.542110222774088], [81.19296468041476, 16.542027944537136],
  [81.19309342644748, 16.541945666265097], [81.19326508782443, 16.541863387957967], [81.1933509185129, 16.5418428183757],
  [81.19386551014189, 16.54166442059583], [81.19515297046904, 16.541727141119313], [81.19536754719023, 16.541727141119313],
  [81.19571086994414, 16.541727141119313], [81.19635739147326, 16.541622286233615], [81.19691529094835, 16.54158114701547],
  [81.19734444439074, 16.54154000778855], [81.19833149730822, 16.541375450793165], [81.1987606507506, 16.541210893657396],
  [81.19944729625841, 16.541128615036882], [81.19983353435656, 16.541005197040306], [81.20013394176623, 16.540881778964774],
  [81.20060601055285, 16.54079950020388], [81.20090641796251, 16.540593803148166], [81.20129265606066, 16.540593803148166],
  [81.20210804760119, 16.540593803148166], [81.20275177776476, 16.540676081996775], [81.20305218517443, 16.540717221407913],
  [81.20339550792833, 16.540717221407913], [81.20382466137072, 16.540717221407913], [81.20395340740343, 16.540717221407913],
  [81.20416798412462, 16.540717221407913], [81.20451130687853, 16.540717221407913], [81.20502629100939, 16.54116975435152],
  [81.20524086773058, 16.54116975435152], [81.20567002117296, 16.54141659005517], [81.20579876720568, 16.54141659005517],
  [81.20639958202501, 16.54186912135825], [81.20687165081164, 16.542239373452983], [81.20700039684435, 16.542239373452983],
  [81.20721497356554, 16.54228051253076], [81.2073866349425, 16.54228051253076], [81.20768704235216, 16.54228051253076],
  [81.20785870372912, 16.54232165159976], [81.20803036510607, 16.54232165159976], [81.20832303526265, 16.54232165159976],
  [81.2084946966396, 16.54232165159976], [81.2087092733608, 16.54232165159976], [81.2090525961147, 16.54232165159976],
  [81.20978215696675, 16.54232165159976], [81.21025422575337, 16.542239373452983], [81.21059754850728, 16.542239373452983],
  [81.21094087126119, 16.542239373452983], [81.21111253263814, 16.542239373452983], [81.211627516769, 16.54215709527113],
  [81.21201375486714, 16.54207481705418], [81.2127433157192, 16.542033677932533], [81.21300080778462, 16.542033677932533],
  [81.2130866384731, 16.541992538802123], [81.21334413053853, 16.541951399662935], [81.2139878607021, 16.54186912135825],
  [81.21428826811177, 16.541704564643588], [81.21463159086568, 16.541622286233615], [81.21471742155416, 16.541087475713464],
  [81.21493199827535, 16.541046336381267], [81.21514657499654, 16.541005197040306], [81.21540406706197, 16.541005197040306],
  [81.21553281309468, 16.541005197040306], [81.21561864378316, 16.541005197040306], [81.21613362791402, 16.541005197040306],
  [81.21613362791402, 16.540840639588723], [81.21630528929097, 16.540634942576858], [81.21630528929097, 16.54047038480945],
  [81.21634820463521, 16.54014126885357], [81.21634820463521, 16.540017850225375], [81.21634820463521, 16.53985329193163],
  [81.21651986601216, 16.539688733497524], [81.21660569670064, 16.53952417492307], [81.21660569670064, 16.53935961620826],
  [81.21682027342183, 16.539195057353098], [81.21682027342183, 16.53911277787289], [81.21690610411031, 16.53894821880719],
  [81.21690610411031, 16.53870137994552], [81.21716359617574, 16.538577960396257], [81.21724942686421, 16.538454540768054],
  [81.21724942686421, 16.5383311210609], [81.21759274961812, 16.538125421373554], [81.21759274961812, 16.538043141437218],
  [81.2180219030605, 16.538043141437218], [81.21827939512593, 16.538043141437218], [81.21836522581441, 16.537960861465795],
  [81.21866563322408, 16.538002001455894], [81.21909141540527, 16.538056911922826], [81.21925818091468, 16.53802626304245],
  [81.21934401160316, 16.53802626304245], [81.21949421530799, 16.53802626304245], [81.21960150366858, 16.53802626304245],
  [81.21996628409461, 16.538005693051083], [81.22185945510864, 16.538159761830414], [81.22490154868201, 16.537450302455326],
  [81.22865433659472, 16.536805489373616]
];

// Helper: Point in Polygon Algorithm (Ray-casting)
const isPointInPolygon = (lat: number, lng: number, polygon: number[][]) => {
  let isInside = false;
  // Standard ray-casting: lng is X, lat is Y
  for (let i = 0, j = polygon.length - 1; i < polygon.length; j = i++) {
    const xi = polygon[i][0], yi = polygon[i][1];
    const xj = polygon[j][0], yj = polygon[j][1];
    const intersect = ((yi > lat) !== (yj > lat)) &&
      (lng < (xj - xi) * (lat - yi) / (yj - yi) + xi);
    if (intersect) isInside = !isInside;
  }
  return isInside;
};

const calculateDistance = (lat1: number, lon1: number, lat2: number, lon2: number) => {
  const R = 6371; // Earth radius in km
  const dLat = (lat2 - lat1) * (Math.PI / 180);
  const dLon = (lon2 - lon1) * (Math.PI / 180);
  const a = 
    Math.sin(dLat / 2) * Math.sin(dLat / 2) +
    Math.cos(lat1 * (Math.PI / 180)) * Math.cos(lat2 * (Math.PI / 180)) * 
    Math.sin(dLon / 2) * Math.sin(dLon / 2); 
  const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a)); 
  return R * c;
};

const CraftPage: React.FC = () => {
  const { cart, removeFromCart, placeOrder, currentUser } = useAppContext();
  const [address, setAddress] = useState('');
  const [city, setCity] = useState(currentUser?.city || '');
  const [pincode, setPincode] = useState(currentUser?.pincode || '');
  const [phone, setPhone] = useState(currentUser?.phone || '');
  const [coords, setCoords] = useState<{ lat: number; lng: number } | undefined>(undefined);
  const [orderPlaced, setOrderPlaced] = useState(false);
  const [isLocating, setIsLocating] = useState(false);
  const navigate = useNavigate();

  const itemTotal = cart.reduce((acc, item) => acc + (item.calculatedPrice * item.quantity), 0);

  // Advanced Geofencing-based Fee Calculation
  const deliveryFeeDetails = useMemo(() => {
    // 1. Base amount fee
    let baseFee = 0;
    if (itemTotal < 100) baseFee = 5;
    else if (itemTotal < 400) baseFee = 10;
    else if (itemTotal < 1500) baseFee = 20;
    else baseFee = 0;

    let extraFee = 0;
    let distance = 0;
    let isInside = true;

    if (coords) {
      // 2. Geofence Check
      isInside = isPointInPolygon(coords.lat, coords.lng, KAIKALURU_POLYGON);
      
      if (!isInside) {
        // Calculate distance from center to point to determine extra KM fee
        distance = calculateDistance(KAIKALURU_CENTER.lat, KAIKALURU_CENTER.lng, coords.lat, coords.lng);
        
        // Per user request: If even 100m extra, add 5 per km. Neglect < 100m.
        // We calculate distance from the center. Usually outside polygon means a certain radius is exceeded.
        // Since user provided a polygon and mentioned "if this radius crossed", 
        // we'll apply the distance fee from center if outside the polygon.
        if (distance >= 0.1) {
          extraFee = Math.round(distance * 5);
        }
      }
    }

    return {
      baseFee,
      extraFee,
      totalFee: baseFee + extraFee,
      isOutside: !isInside,
      distance: distance.toFixed(2)
    };
  }, [itemTotal, coords]);

  const finalTotal = itemTotal + deliveryFeeDetails.totalFee;

  const handleGetLocation = () => {
    if (!navigator.geolocation) { alert("Geolocation is not supported by your browser"); return; }
    setIsLocating(true);
    navigator.geolocation.getCurrentPosition(
      (pos) => { 
        setCoords({ lat: pos.coords.latitude, lng: pos.coords.longitude });
        setAddress(prev => prev || "Live Location Attached");
        setIsLocating(false); 
      },
      () => { alert("Unable to fetch location. Please enter manually."); setIsLocating(false); },
      { enableHighAccuracy: true }
    );
  };

  const handleBuy = (e: React.FormEvent) => {
    e.preventDefault();
    if (!address || !phone || !city || !pincode) { alert("All fields are mandatory"); return; }
    placeOrder({ 
      address, city, pincode, phone, 
      lat: coords?.lat, lng: coords?.lng, 
      deliveryFee: deliveryFeeDetails.totalFee 
    });
    setOrderPlaced(true);
  };

  if (orderPlaced) return (
    <div className="py-20 text-center space-y-6 animate-in fade-in duration-700">
      <div className="bg-green-100 p-8 w-28 h-28 rounded-full text-green-600 mx-auto flex items-center justify-center shadow-inner"><CheckCircle size={48} /></div>
      <div className="space-y-2">
        <h2 className="text-3xl font-black text-gray-800">Order Successful!</h2>
        <p className="text-gray-500 font-bold uppercase text-[10px] tracking-[3px]">Thank you for shopping with Kirana Kart</p>
      </div>
      <button onClick={() => navigate('/orders')} className="bg-gray-900 text-white px-10 py-4 rounded-3xl font-black shadow-2xl hover:bg-black transition-all">Track Order</button>
    </div>
  );

  if (cart.length === 0) return (
    <div className="py-32 text-center space-y-4">
      <ShoppingCart size={48} className="mx-auto text-gray-200" />
      <p className="text-gray-400 font-black uppercase text-xs tracking-widest">Your craft is empty</p>
      <button onClick={() => navigate('/')} className="text-green-600 font-black text-sm underline underline-offset-4">Explore Marketplace</button>
    </div>
  );

  return (
    <div className="space-y-6 pb-20">
      <h2 className="text-2xl font-black text-gray-800 tracking-tight flex items-center gap-2"><ShoppingCart className="text-green-600" /> Checkout Summary</h2>
      
      <div className="bg-white rounded-3xl shadow-sm border border-gray-100 overflow-hidden">
        <div className="bg-gray-50 px-6 py-4 border-b flex justify-between items-center">
          <span className="text-[10px] font-black text-gray-400 uppercase tracking-widest">Ordered Items</span>
          <span className="text-[10px] font-black text-gray-400 uppercase tracking-widest">{cart.length} Total</span>
        </div>
        {cart.map(item => {
          const cartId = `${item.id}-${item.selectedBrandId}-${item.selectedUnit}`;
          return (
            <div key={cartId} className="p-5 border-b border-gray-50 flex justify-between items-center hover:bg-gray-50/30 transition-colors">
              <div className="flex gap-4">
                <div className="bg-green-50 text-green-600 w-8 h-8 rounded-lg flex items-center justify-center font-black text-xs shrink-0">x{item.quantity}</div>
                <div>
                  <h4 className="font-bold text-gray-800 leading-none mb-1">{item.name}</h4>
                  <p className="text-[9px] text-gray-400 font-bold uppercase tracking-wider">
                    {item.selectedBrandName} • {item.selectedUnit}
                  </p>
                </div>
              </div>
              <div className="flex items-center gap-4">
                <span className="font-black text-gray-700">₹{(item.calculatedPrice * item.quantity).toFixed(0)}</span>
                <button onClick={() => removeFromCart(cartId)} className="text-red-200 hover:text-red-500 transition-colors"><Trash2 size={16} /></button>
              </div>
            </div>
          );
        })}
        
        <div className="p-6 bg-green-50/30 space-y-3">
          <div className="flex justify-between text-sm font-bold text-gray-500"><span>Subtotal</span><span>₹{itemTotal.toFixed(0)}</span></div>
          <div className="flex justify-between text-sm font-bold text-gray-500">
            <span className="flex items-center gap-1.5"><Truck size={14} /> Local Delivery Fee</span>
            <span>₹{deliveryFeeDetails.baseFee}</span>
          </div>
          
          {deliveryFeeDetails.extraFee > 0 && (
            <div className="flex justify-between text-[11px] font-black text-orange-600 bg-orange-50 p-3 rounded-2xl border border-orange-100">
              <span className="flex items-center gap-1.5 uppercase tracking-widest"><MapIcon size={12} /> Area Out-of-Reach Fee ({deliveryFeeDetails.distance}km)</span>
              <span>+ ₹{deliveryFeeDetails.extraFee}</span>
            </div>
          )}

          <div className="flex justify-between items-center pt-4 border-t border-gray-200 mt-2">
            <span className="text-lg font-black text-gray-800">Final Amount</span>
            <div className="text-right">
               <span className="text-3xl font-black text-green-600 tracking-tighter">₹{finalTotal.toFixed(0)}</span>
               <p className="text-[8px] text-gray-400 font-bold uppercase tracking-widest">Includes All Taxes & Charges</p>
            </div>
          </div>
        </div>
      </div>

      <form onSubmit={handleBuy} className="bg-white p-6 rounded-3xl shadow-sm border border-gray-100 space-y-6">
        <div className="flex items-center justify-between border-b pb-4">
          <h3 className="text-lg font-black flex items-center gap-2 uppercase tracking-widest"><MapPin size={20} className="text-red-500" /> Delivery Target</h3>
          {!coords && <span className="text-[8px] font-black text-red-400 bg-red-50 px-2 py-1 rounded-full animate-pulse">LOCATION REQUIRED</span>}
        </div>

        <div className="space-y-4">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
             <div className="space-y-1">
               <label className="text-[9px] font-black text-gray-400 uppercase tracking-widest ml-1">Contact Phone</label>
               <input required value={phone} onChange={e => setPhone(e.target.value)} placeholder="Enter Mobile Number" className="w-full px-5 py-4 rounded-2xl border-2 border-gray-50 bg-gray-50/50 outline-none focus:border-green-500 font-bold transition-all" />
             </div>
             <div className="space-y-1">
                <label className="text-[9px] font-black text-gray-400 uppercase tracking-widest ml-1">City / Town</label>
                <input required value={city} onChange={e => setCity(e.target.value)} placeholder="Current City" className="w-full px-5 py-4 rounded-2xl border-2 border-gray-50 bg-gray-50/50 outline-none focus:border-green-500 font-bold transition-all" />
             </div>
          </div>
          
          <div className="space-y-1">
             <label className="text-[9px] font-black text-gray-400 uppercase tracking-widest ml-1">Pin Code</label>
             <input required value={pincode} onChange={e => setPincode(e.target.value)} placeholder="6-digit Pincode" className="w-full px-5 py-4 rounded-2xl border-2 border-gray-50 bg-gray-50/50 outline-none focus:border-green-500 font-bold transition-all" />
          </div>

          <div className="space-y-1">
             <label className="text-[9px] font-black text-gray-400 uppercase tracking-widest ml-1">Complete Address</label>
             <textarea required value={address} onChange={e => setAddress(e.target.value)} placeholder="Door No, Street Name, Landmark..." className="w-full px-5 py-4 rounded-2xl border-2 border-gray-50 bg-gray-50/50 outline-none focus:border-green-500 min-h-[120px] font-bold transition-all" />
          </div>
        </div>
        
        <div className="space-y-3">
          <button type="button" onClick={handleGetLocation} className={`w-full py-5 rounded-3xl font-black text-[11px] uppercase tracking-[3px] flex items-center justify-center gap-3 transition-all border-2 ${coords ? 'bg-blue-600 border-blue-600 text-white shadow-lg' : 'bg-white border-dashed border-gray-300 text-gray-400 hover:border-green-400 hover:text-green-600'}`}>
            {isLocating ? 'Scanning GPS Satellites...' : coords ? <><CheckCircle size={18} /> Location Synchronized</> : <><MapPin size={18} /> Sync Live Location</>}
          </button>
          
          <div className="bg-orange-50/50 p-4 rounded-2xl border border-orange-100 flex gap-3 items-start shadow-sm">
            <Info size={24} className="text-orange-400 shrink-0" />
            <p className="text-[9px] text-orange-700 font-bold leading-relaxed uppercase tracking-wider">
              Kirana Kart operates within a defined Kaikaluru perimeter. 
              Orders outside this boundary attract an automatic distance fee of ₹5 per kilometer.
              Please sync your location for an accurate bill.
            </p>
          </div>
        </div>

        <button type="submit" className="w-full bg-green-600 text-white py-6 rounded-3xl font-black shadow-2xl flex items-center justify-center gap-4 active:scale-95 transition-all mt-6 text-xl tracking-tighter"><CreditCard size={28} /> PAY & PLACE ORDER</button>
      </form>
    </div>
  );
};

export default CraftPage;