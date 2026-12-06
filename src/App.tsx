import { useEffect, useState } from 'react';
import { propertyConfig } from './config/propertyConfig';
import { RoomId, addDaysDateString, getRoomById, getTodayDateString } from './data/rooms';
import { ActivePage, Header } from './components/Header';
import { HomeView } from './components/HomeView';
import { RoomDetailsView } from './components/RoomDetailsView';
import { BookingEnquiryView } from './components/BookingEnquiryView';
import { Footer } from './components/Footer';
import { EnquiryDraft } from './components/BookingEnquiryBar';

function parseUrlState(): { page: ActivePage; roomId: RoomId } {
  const params = new URLSearchParams(window.location.search);
  const view = params.get('view');
  const roomParam = params.get('room');
  const validRoom: RoomId =
    roomParam === 'valley' || roomParam === 'pinewood' || roomParam === 'cottage'
      ? roomParam
      : 'cottage';

  if (view === 'room') {
    return { page: 'room', roomId: validRoom };
  }
  if (view === 'enquiry') {
    return { page: 'enquiry', roomId: validRoom };
  }
  return { page: 'home', roomId: validRoom };
}

export default function App() {
  const initial = parseUrlState();
  const [activePage, setActivePage] = useState<ActivePage>(initial.page);
  const [selectedRoomId, setSelectedRoomId] = useState<RoomId>(initial.roomId);

  const today = getTodayDateString();
  const [enquiryDraft, setEnquiryDraft] = useState<EnquiryDraft>({
    checkIn: addDaysDateString(today, 7),
    checkOut: addDaysDateString(today, 10),
    adults: 2,
    children: 0,
    roomPreference: initial.page === 'enquiry' ? initial.roomId : 'cottage',
  });

  useEffect(() => {
    const handlePopState = () => {
      const parsed = parseUrlState();
      setActivePage(parsed.page);
      setSelectedRoomId(parsed.roomId);
    };
    window.addEventListener('popstate', handlePopState);
    return () => window.removeEventListener('popstate', handlePopState);
  }, []);

  useEffect(() => {
    if (activePage === 'room') {
      const room = getRoomById(selectedRoomId);
      document.title = `${room?.name || 'Room Details'} — ${propertyConfig.propertyName}`;
    } else if (activePage === 'enquiry') {
      document.title = `Booking Enquiry — ${propertyConfig.propertyName}`;
    } else {
      document.title = `${propertyConfig.propertyName} — Boutique Mountain Homestay, Mussoorie`;
    }
  }, [activePage, selectedRoomId]);

  const syncUrl = (page: ActivePage, roomId?: RoomId) => {
    const url = new URL(window.location.href);
    if (page === 'home') {
      url.searchParams.delete('view');
      url.searchParams.delete('room');
    } else {
      url.searchParams.set('view', page);
      if (roomId) {
        url.searchParams.set('room', roomId);
      }
    }
    window.history.pushState({}, '', url.toString());
  };

  const navigateHome = (sectionId?: string) => {
    setActivePage('home');
    syncUrl('home');
    if (sectionId) {
      window.setTimeout(() => {
        if (sectionId === 'top') {
          window.scrollTo({ top: 0, behavior: 'smooth' });
        } else {
          const el = document.getElementById(sectionId);
          el?.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }
      }, 60);
    } else {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  const openRoomDetails = (roomId: RoomId) => {
    setSelectedRoomId(roomId);
    setActivePage('room');
    syncUrl('room', roomId);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const openBookingEnquiry = (roomId?: RoomId, overrideDraft?: EnquiryDraft) => {
    if (overrideDraft) {
      setEnquiryDraft(overrideDraft);
    } else if (roomId) {
      setSelectedRoomId(roomId);
      setEnquiryDraft((prev) => ({ ...prev, roomPreference: roomId }));
    }
    setActivePage('enquiry');
    syncUrl('enquiry', roomId || (overrideDraft?.roomPreference !== 'any' ? overrideDraft?.roomPreference : undefined));
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div id="top" className="min-h-screen flex flex-col bg-surface text-on-surface">
      {/* Announcement Bar (only on Home page as in Stitch Desktop/Mobile design) */}
      {activePage === 'home' && (
        <div className="bg-primary text-on-primary border-b border-antique-gold/30 py-2 px-4 text-center">
          <p className="font-label text-[11px] sm:text-xs font-semibold uppercase tracking-widest">
            Your mountain escape awaits.
          </p>
        </div>
      )}

      <Header
        activePage={activePage}
        onNavigateHome={navigateHome}
        onNavigateEnquiry={() => openBookingEnquiry(activePage === 'room' ? selectedRoomId : undefined)}
      />

      {activePage === 'home' && (
        <HomeView
          draft={enquiryDraft}
          onChangeDraft={setEnquiryDraft}
          onOpenRoomDetails={openRoomDetails}
          onOpenBookingEnquiry={openBookingEnquiry}
        />
      )}

      {activePage === 'room' && (
        <RoomDetailsView
          selectedRoomId={selectedRoomId}
          onSelectRoomId={(id) => {
            setSelectedRoomId(id);
            syncUrl('room', id);
          }}
          onEnquireForRoom={(id) => openBookingEnquiry(id)}
        />
      )}

      {activePage === 'enquiry' && (
        <BookingEnquiryView draft={enquiryDraft} onChangeDraft={setEnquiryDraft} />
      )}

      <Footer
        onNavigateHome={navigateHome}
        onOpenRoomDetails={() => openRoomDetails(selectedRoomId)}
        onOpenBookingEnquiry={() => openBookingEnquiry()}
      />
    </div>
  );
}
