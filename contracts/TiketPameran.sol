// SPCX-License-Identifier : MIT
pragma solidity ^0.8.20;

import "@openzeppelin/contracts/token/ERC721/extensions/ERC721URIStorage.sol";
import "@openzeppelin/contracts/access/AccessControl.sol";

contract TiketPameran is ERC721URIStorage, AccessControl {
    //peran
    bytes32 public constant PANITIA_ROLE = keccak256("PANITIA_ROLE");
    bytes32 public constant PETUGAS_ROLE = keccak256("PETUGAS_ROLE");

    //Data zona/acara
    struct EventData {
        string name;
        uint256 quota;  // kuota  maksimal
        uint256 issued; // jumlah tiket yang sudah  terbit
        bool exists;
    }

    uint256 public eventCount;
    uint256 private _nextTokenId;

    mapping (uint256 => EventData) public events_;      // eventId => data zona
    mapping(uint256 => uint256) public ticketEvent;     // tonkenId => eventId
    mapping(uint256=> bool) public used;                // tokenId =>  sudah dipakai

    // event (catatan untuk web dan test)
    event EventCreated(uint256 indexed eventId, string name, uint256 quota);
    event TicketIssued(uint256 indexed tokenId, uint256 indexed eventId, address indexed to);
    event TicketUsed(uint256 indexed tonkenId, address indexed officer);

    constructor() ERC721("Tiket Polned Berunjuk Karya", "BPK"){
        _grantRole(DEFAULT_ADMIN_ROLE, msg.sender);
        _grantRole(PANITIA_ROLE, msg.sender);
    }
    

    //panitia nembuat zona dengan kuota
    function createEvent(string calldata name, uint256 quota)
        external
        onlyRole(PANITIA_ROLE)
        returns (uint256 eventId) 
    {
        require(bytes(name).length > 0,  "Nama kosong");
        require(quota > 0, "Kuota harus lebih dari 0");

        eventId = ++eventCount;
        events_[eventId] = EventData(name,  quota, 0,  true);

        emit EventCreated(eventId, name,  quota);
    }

    // panitia menerbitkan tiket ke wallet peserta
    function issueTicket(address to, uint256 eventId, string calldata uri)
        external
        onlyRole(PANITIA_ROLE)
        returns  (uint256 tokenId)
    {
        require(to != address(0), "Penerima tidak valid");
        EventData storage e = events_[eventId];
        require(e.exists, "Zona tidak ditemukan");
        require(e.issued < e.quota, "Kuota habis");

        e.issued += 1;          // Ubah state  lebih dahulu
        tokenId =  ++_nextTokenId;
        ticketEvent[tokenId] = eventId;

        _safeMint(to, tokenId);     // baru mint
        _setTokenURI(tokenId, uri);

        emit TicketIssued(tokenId, eventId, to);
    }

    //petugas melakukan checkin
    function checkIn(uint256 tokenId) external onlyRole(PETUGAS_ROLE) {
        _requireOwned(tokenId);
        require(!used[tokenId], "Tiket sudah dipakai");

        used[tokenId] = true;
        emit TicketUsed(tokenId, msg.sender);
    }
    // Wajib ada karena dua parent punya fungsi ini
    function supportsInterface(bytes4 interfaceID)
     public
     view
     override(ERC721URIStorage, AccessControl)
     returns (bool)
     {
        return super.supportsInterface(interfaceID);
     }
}